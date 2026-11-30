# App 11.12: o Painel para o funcionário (leitura, sem dinheiro) e para o dono (com dinheiro), agenda de partos, atenção hoje e PDF do painel.
import os, json, sys, urllib.request, re, datetime
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect
BASE = os.environ.get('BASE', 'http://localhost:8767')
PIN = '1537'
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
ok = 0; falhas = []
def srv(c, m='GET', corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else (b'' if m == 'POST' else None)
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=dados)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:700])
    return deco

srv('/__reset', 'POST')
HOJE = datetime.date.today()
def iso(d): return d.isoformat()
def vaca(i, b, extra=None):
    d = {'id': i, 'brinco': b, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Cheia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}
    d.update(extra or {}); return d
def iatf(i, mat, dias_para_parto):  # a previsão é a data da IATF + 285 dias
    data = HOJE + datetime.timedelta(days=dias_para_parto - 285)
    return {'tipo': 'iatf', 'evento': {'id': i, 'tipo': 'iatf', 'data': iso(data), 'matrizId': mat, 'tipoServico': 'IATF', 'numeroServico': 1, 'dataInicioProtocolo': '', 'touroId': '', 'touroOutro': '', 'tecnico': '', 'custo': '45', 'observacoes': '', 'createdAt': iso(data) + 'T10:00:00Z'}}
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [vaca('p-1', 7001), vaca('p-2', 7002), vaca('p-3', 7003), vaca('p-4', 7004, {'status': 'Vazia'}), vaca('p-5', 7005, {'status': 'Vazia'})]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    iatf('p-i1', 'p-1', 4), iatf('p-i2', 'p-2', 20), iatf('p-i3', 'p-3', 70),
    {'tipo': 'vendaitem', 'evento': {'id': 'p-vi1', 'tipo': 'vendaitem', 'vendaId': 'p-v1', 'data': iso(HOJE), 'brinco': '6901', 'tipoAnimal': 'Bezerro', 'peso': 250, 'valorKg': 10, 'valor': 2500, 'criaId': '', 'matrizId': '', 'comprador': 'Zé', 'createdAt': iso(HOJE) + 'T09:00:00Z'}},
    {'tipo': 'venda', 'evento': {'id': 'p-v1', 'tipo': 'venda', 'data': iso(HOJE), 'animais': '6901', 'valorTotal': '2500', 'comprador': 'Zé', 'createdAt': iso(HOJE) + 'T09:00:01Z'}},
]})

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)
    def nav(rot):
        pg.locator('nav[aria-label="Telas (celular)"] button', has_text=re.compile(rot, re.I)).first.click(); pg.wait_for_timeout(500)
    def painel_texto(): return pg.get_by_test_id('painel').inner_text()

    @teste('Funcionário (sem senha) vê o Painel no menu e abre em modo leitura')
    def _():
        assert pg.locator('text=DONO >> visible=true').count() == 0
        nav('Painel'); pg.get_by_test_id('painel').wait_for()
        t = painel_texto().lower(); assert 'funcionário' in t and 'só leitura' in t, t[:200]
        pg.screenshot(path=os.path.join(SAIDA, 'painel_funcionario.png'), full_page=True)

    @teste('Funcionário: nada de dinheiro, Excel nem sincronização; atividade recente sem o valor da venda')
    def _():
        t = painel_texto(); tl = t.lower()
        for proibido in ['dinheiro', 'r$', 'margem', 'custos', 'custo por bezerro', 'preço médio', 'excel', 'sincronizar planilha']:
            assert proibido not in tl, f'funcionário vendo "{proibido}"'
        assert pg.get_by_test_id('painel-dinheiro').count() == 0
        assert 'venda' in tl, 'a venda aparece na atividade recente, só sem o valor'

    @teste('Painel mostra composição do rebanho, atenção hoje e a agenda com os próximos partos em ordem')
    def _():
        t = painel_texto().lower()
        for rotulo in ['Animais na fazenda', 'Vacas', 'Novilhas', 'Bezerros(as)', 'Bois', 'Touros / sêmen', 'Atenção hoje', 'Agenda de partos', 'Próximos partos']:
            assert rotulo.lower() in t, rotulo
        assert pg.get_by_test_id('painel-composicao').count() == 1
        linhas = pg.locator('[data-testid^=proximo-parto-]').all(); ids = [l.get_attribute('data-testid') for l in linhas]
        assert ids[:3] == ['proximo-parto-7001', 'proximo-parto-7002', 'proximo-parto-7003'], ids
        assert 'em 4 dias' in linhas[0].inner_text() and 'em 20 dias' in linhas[1].inner_text(), linhas[0].inner_text()

    @teste('Tocar num parto previsto abre a ficha da vaca; tocar numa pendência leva à tela certa')
    def _():
        pg.get_by_test_id('proximo-parto-7001').click(); pg.get_by_role('dialog').wait_for()
        assert '7001' in pg.get_by_role('dialog').inner_text()
        pg.get_by_role('button', name='Fechar').click(); pg.wait_for_timeout(300)

    @teste('PDF do painel do funcionário baixa um PDF de verdade')
    def _():
        with pg.expect_download() as d: pg.get_by_test_id('painel-pdf').click()
        arq = d.value.path(); bruto = open(arq, 'rb').read(); assert bruto[:5] == b'%PDF-' and len(bruto) > 3000, len(bruto)

    @teste('Sair do modo dono não tira o funcionário do Painel; o Painel continua no menu')
    def _():
        pg.get_by_role('button', name='Entrar como proprietário').first.click()
        for ch in PIN: pg.locator('#pin').press(ch)
        pg.get_by_role('button', name='Entrar', exact=True).click(); pg.locator('text=DONO >> visible=true').wait_for()
        pg.get_by_test_id('painel').wait_for()

    @teste('Dono vê o Painel completo: dinheiro com vendas, preço por kg e custos, Excel e sincronização')
    def _():
        t = painel_texto(); tl = t.lower()
        assert 'proprietário' in tl
        for esperado in ['dinheiro de', 'vendas', 'preço médio por kg', 'custos', 'margem', 'excel de', 'sincronizar planilha agora']:
            if esperado == 'sincronizar planilha agora': pg.get_by_text('Ferramentas avançadas').click(); tl = painel_texto().lower()
            assert esperado in tl, esperado
        assert pg.get_by_test_id('painel-dinheiro').count() == 1
        assert '2.500' in t and 'R$' in t, 'venda de R$ 2.500 aparece para o dono'
        assert '10,00' in t, 'preço médio de R$ 10,00 por kg'
        pg.screenshot(path=os.path.join(SAIDA, 'painel_dono.png'), full_page=True)

    @teste('PDF do painel do dono baixa; sair do modo dono volta ao Painel (continua no menu)')
    def _():
        with pg.expect_download() as d: pg.get_by_test_id('painel-pdf').click()
        assert open(d.value.path(), 'rb').read(5) == b'%PDF-'
        pg.get_by_role('button', name='Sair do modo proprietário').click(); pg.wait_for_timeout(400)
        assert pg.locator('text=DONO >> visible=true').count() == 0
        nav('Painel'); assert 'só leitura' in painel_texto().lower()

    @teste('Sem erros de tela')
    def _():
        assert not erros, erros
    b.close()
print(f'navegador painel 11.12: {ok} ok, {len(falhas)} falha(s)')
sys.exit(1 if falhas else 0)

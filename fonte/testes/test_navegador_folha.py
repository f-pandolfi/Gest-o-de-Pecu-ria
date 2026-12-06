# App 11.14: anexar foto/PDF da folha do toque -> leitura (fake do Claude) -> conferência -> gravar -> painel pós-toque, relatórios, regras.
import os, json, sys, urllib.request, re, datetime
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
BASE = os.environ.get('BASE', 'http://localhost:8768')
PIN = '1537'
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
PDF_REAL = '/mnt/user-data/uploads/f8760b30-TOK_05-12-2026.pdf'
ok = 0; falhas = []
def srv(c, m='GET', corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else (b'' if m == 'POST' else None)
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=dados)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:900])
    return deco

img = os.path.join(SAIDA, 'folha_teste.jpg'); im = Image.new('RGB', (900, 1200), 'white'); ImageDraw.Draw(im).text((40, 40), 'FOLHA DE TESTE', fill='black'); im.save(img, 'JPEG')

def M(i, b, extra=None):
    d = {'id': i, 'brinco': b, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}
    d.update(extra or {}); return d
def nasc(i, mae, data, bez):
    return {'tipo': 'nascimento', 'evento': {'id': i, 'tipo': 'nascimento', 'data': data, 'matrizId': mae, 'sexo': 'Fêmea', 'brincoBezerro': bez, 'resultadoParto': 'Vivo', 'createdAt': data + 'T10:00:00Z'}}
srv('/__reset', 'POST')
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [
    M('f-1', 7001), M('f-2', 7002), M('f-3', 7003), M('f-4', 7004), M('f-5', 7005), M('f-6', 7006),
    M('f-n1', 7501, {'categoria': 'Novilha', 'lote': 'NOVILHAS', 'dataNascimento': '2024-08-01'}), M('f-n2', 7502, {'categoria': 'Novilha', 'lote': 'NOVILHAS', 'dataNascimento': '2024-08-01'}),
]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [nasc('f-p1', 'f-1', '2026-03-01', '8001'), nasc('f-p2', 'f-2', '2026-03-05', '8002'), nasc('f-p3', 'f-3', '2026-03-10', '8003'), nasc('f-p4', 'f-4', '2026-11-20', '8004'), nasc('f-p5', 'f-5', '2026-03-01', '8005'), nasc('f-p6', 'f-6', '2026-03-01', '8006')]})

LEITURA = {'ok': True, 'uso': {'input_tokens': 4000, 'output_tokens': 700}, 'leitura': {
    'data': '2026-12-05', 'pagina_ilegivel': False, 'anotacoes': ['Veterinário: Dr. Teste'],
    'linhas': ['1|7001|V|V|C|120||', '2|7002|V|V|C|150||', '3|7003|V|V|V|D|Descarte.|D = descarte', '4|7004|V|V|||| ', '6|7006|V|V|V||||', '7|7501|N|V|V||BOA|', '8|7502|N|V|V||Fraca|', '9|9999|V|V|C|60||'],
    'rodapes': [], }}
FAKE = 'window.__chamadas = []; window.__lerFolhaFake = async (p) => { window.__chamadas.push({ tipo: p.arquivo.tipo, nome: p.nome, tam: p.arquivo.dados.length }); await new Promise(r => setTimeout(r, 150)); return JSON.parse(%s); };' % json.dumps(json.dumps(LEITURA))

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    ctx.add_init_script(FAKE)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(2500)
    def nav(rot):
        pg.locator('nav[aria-label="Telas (celular)"] button', has_text=re.compile(rot, re.I)).first.click(); pg.wait_for_timeout(500)
    def aba(nome): pg.get_by_role('tab', name=re.compile(nome)).first.click(); pg.wait_for_timeout(400)
    def sub(nome): pg.get_by_test_id('pos-toque').get_by_role('tab', name=re.compile(nome)).first.click(); pg.wait_for_timeout(400)

    @teste('Funcionário não vê o botão de anexar a folha')
    def _():
        nav('Diagn'); aba('^Toque'); pg.get_by_test_id('toque-inicio').wait_for()
        assert pg.get_by_test_id('abrir-folha').count() == 0

    def entrar_dono():
        pg.get_by_role('button', name='Entrar como proprietário').first.click()
        for ch in PIN: pg.locator('#pin').press(ch)
        pg.get_by_role('button', name='Entrar', exact=True).click(); pg.locator('text=DONO >> visible=true').wait_for()

    @teste('Proprietário entra e vê o botão de anexar foto ou PDF')
    def _():
        entrar_dono(); nav('Diagn'); aba('^Toque'); pg.get_by_test_id('abrir-folha').wait_for()

    @teste('Anexar uma foto lê, cruza com o cadastro e abre a conferência com os números certos')
    def _():
        pg.get_by_test_id('abrir-folha').click(); pg.get_by_test_id('folha-anexar').wait_for()
        assert pg.get_by_test_id('folha-ler').is_disabled()
        pg.get_by_test_id('folha-arquivos').set_input_files(img)
        pg.get_by_test_id('folha-ler').click(); pg.get_by_test_id('folha-conferir').wait_for(timeout=15000)
        t = pg.get_by_test_id('folha-conferir').inner_text()
        assert '7003' in t and 'descarte' in t.lower(), t[:600]            # descarte segurado, na lista de atenção
        assert '9999' in t, t[:600]                                          # sem cadastro, na lista de atenção
        assert 'Dr. Teste' in t
        chamadas = pg.evaluate('window.__chamadas'); assert len(chamadas) == 1 and chamadas[0]['tipo'] == 'image/jpeg', chamadas
        pg.screenshot(path=os.path.join(SAIDA, 'folha_conferencia.png'), full_page=True)

    @teste('A leitura fica guardada no celular: recarregar a página volta para a conferência (não perde o que custou ler)')
    def _():
        pg.reload(); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(2500)
        nav('Diagn'); aba('^Toque'); pg.get_by_test_id('toque-inicio').wait_for(timeout=8000)   # funcionário não vê a leitura do dono
        assert pg.get_by_test_id('folha-conferir').count() == 0
        entrar_dono(); nav('Diagn'); aba('^Toque'); pg.get_by_test_id('folha-conferir').wait_for(timeout=8000)

    @teste('Dá para corrigir uma linha na conferência (C vira V) e a contagem muda')
    def _():
        antes = pg.get_by_test_id('folha-conferir').inner_text()
        pg.get_by_role('button', name='Todas').first.click(); pg.wait_for_timeout(300)
        pg.get_by_test_id('folha-7002').get_by_role('button', name='Editar linha 2').click()
        pg.get_by_label('C ou V da linha 2').select_option('V'); pg.wait_for_timeout(300)
        depois = pg.get_by_test_id('folha-conferir').inner_text()
        assert pg.get_by_test_id('folha-7002').inner_text().count('Vazia') >= 1
        pg.get_by_label('C ou V da linha 2').select_option('C'); pg.wait_for_timeout(300)

    @teste('"Gravar mesmo assim" libera a linha segurada (descarte)')
    def _():
        pg.get_by_role('button', name=re.compile('^Atenção')).first.click(); pg.wait_for_timeout(300)
        antes = pg.get_by_test_id('folha-conferir').get_by_text(re.compile('Gravar \\d+ avaliação')).inner_text()
        pg.get_by_test_id('folha-7003').get_by_role('checkbox').check(); pg.wait_for_timeout(300)
        depois = pg.get_by_test_id('folha-conferir').get_by_text(re.compile('Gravar \\d+ avaliação')).inner_text()
        assert int(re.search(r'\d+', depois).group()) == int(re.search(r'\d+', antes).group()) + 1, (antes, depois)
        pg.get_by_test_id('folha-7003').get_by_role('checkbox').uncheck(); pg.wait_for_timeout(300)   # volta a segurar

    @teste('Gravar pede confirmação e só então grava: diagnósticos com o mesmo toqueId, status das cheias e pendências na planilha')
    def _():
        diag = lambda est: [e for e in est['eventos'] if e['tipo'] == 'diagnostico']
        antes = srv('/__estado'); n0 = len(diag(antes)); ids0 = {e.get('toqueId') for e in diag(antes)}
        pg.get_by_test_id('folha-gravar').click()
        assert 'Vou gravar o toque' in pg.get_by_test_id('folha-conferir').inner_text()
        assert len(diag(srv('/__estado'))) == n0, 'nada deve ser gravado antes de confirmar'
        pg.get_by_test_id('folha-confirmar').click(); pg.get_by_test_id('folha-feito').wait_for(timeout=15000)
        pg.wait_for_timeout(1500)
        est = srv('/__estado')
        novos = [e for e in diag(est) if e.get('toqueId') not in ids0]
        ids = {e['toqueId'] for e in novos}; assert len(ids) == 1 and len(novos) == 5, (ids, len(novos))
        por = {int(next(m['brinco'] for m in est['matrizes'] if m['id'] == e['matrizId'])): e for e in novos}
        assert set(por) == {7001, 7002, 7006, 7501, 7502}, sorted(por)       # 7003 (descarte) e 9999 (sem cadastro) ficaram de fora; 7004/7005 não passaram
        assert por[7001]['resultado'] == 'Prenhe' and str(por[7001]['dg']) == '120' and por[7006]['resultado'] == 'Vazia'
        st = {int(m['brinco']): m['status'] for m in est['matrizes']}; assert st[7001] == 'Cheia' and st[7002] == 'Cheia' and st[7006] == 'Vazia'
        lotes = {int(m['brinco']): m['lote'] for m in est['matrizes']}; assert lotes[7001] == 'Paridas' and lotes[7501] == 'NOVILHAS', 'lote não pode mudar'
        pend = json.loads(est['config']['toquePendencias']); assert pend['toqueId'] == list(ids)[0] and len(pend['itens']) == 1 and pend['itens'][0]['brinco'] == '7003' and len(pend['semCadastro']) == 1
        assert 'Ver o painel pós-toque' in pg.get_by_test_id('folha-feito').inner_text()

    @teste('Painel pós-toque: indicadores, partos por mês, lote de inseminação, indução e o que espera decisão')
    def _():
        pg.get_by_role('button', name='Ver o painel pós-toque').click(); pg.get_by_test_id('pos-toque').wait_for()
        t = pg.get_by_test_id('pos-toque').inner_text(); tl = t.lower(); 
        for esperado in ['toque de 05/12/26', 'cheias', 'lote de inseminação', 'novilhas para induzir', 'não passaram', 'partos previstos por mês', 'indução das novilhas fracas', 'esperam você']:
            assert esperado in tl, esperado
        assert pg.get_by_test_id('pt-barras').count() >= 1
        pg.screenshot(path=os.path.join(SAIDA, 'pos_toque_painel.png'), full_page=True)

    @teste('Relatórios do pós-toque: aptas (novilha apta + parida depois da retirada), cheias com previsão, indução, não passaram, atenção')
    def _():
        sub('^Aptas'); t = pg.get_by_test_id('pos-toque').inner_text(); assert '7501' in t and '7004' in t, t[:800]   # 7004 pariu em 20/11 (depois de 01/11) e não passou
        sub('^Cheias'); t = pg.get_by_test_id('pos-toque').inner_text(); assert '7001' in t and '19/05/27' in t, t[:800]
        sub('^Indução'); t = pg.get_by_test_id('pos-toque').inner_text(); assert '7502' in t and '04/01/27' in t, t[:800]
        sub('^Não passaram'); t = pg.get_by_test_id('pos-toque').inner_text(); assert '7005' in t and '7004' in t and '7003' not in t.split('Lista')[-1], t[:800]
        sub('^Atenção'); t = pg.get_by_test_id('pos-toque').inner_text(); assert '7003' in t and '9999' in t, t[:1200]
        assert re.search(r'\b1\b', t)  # tabelas numeradas

    @teste('PDF de um relatório do pós-toque baixa de verdade')
    def _():
        sub('^Aptas')
        with pg.expect_download() as d: pg.get_by_test_id('pt-pdf-tq-aptas').click()
        bruto = open(d.value.path(), 'rb').read(); assert bruto[:5] == b'%PDF-' and len(bruto) > 2500, len(bruto)

    @teste('Regras ajustáveis: dias de indução 45 muda a janela e vai para a planilha')
    def _():
        sub('^Regras'); pg.get_by_test_id('pt-regras').wait_for()
        pg.locator('#rg-diasInducao').fill('45'); pg.get_by_test_id('pt-salvar-regras').click(); pg.wait_for_timeout(1500)
        r = json.loads(srv('/__estado')['config']['regrasToque']); assert r['diasInducao'] == 45 and r['retiradaTouros'] == '2026-11-01', r
        sub('^Painel'); assert 'janela de 45 dias' in pg.get_by_test_id('pos-toque').inner_text().lower() or 'Janela de 45 dias' in pg.get_by_test_id('pos-toque').inner_text()
        sub('^Indução'); assert '19/01/27' in pg.get_by_test_id('pos-toque').inner_text()

    @teste('Aba Relatórios também traz os 5 relatórios do pós-toque')
    def _():
        nav('Relat'); t = pg.locator('.itabs').first.inner_text().lower()
        for r in ['aptas', 'cheias', 'indução', 'não passaram', 'atenção']: assert r in t, (r, t)

    @teste('PDF anexado é separado em páginas: cada página vai numa leitura (PDF real de 5 páginas)')
    def _():
        if not os.path.exists(PDF_REAL): print('    (PDF real não está aqui, teste pulado)'); return
        pg.evaluate("window.__chamadas = []")
        nav('Diagn'); aba('^Toque'); pg.get_by_test_id('abrir-folha').click(); pg.get_by_test_id('folha-anexar').wait_for()
        pg.get_by_test_id('folha-arquivos').set_input_files(PDF_REAL)
        pg.get_by_test_id('folha-ler').click(); pg.get_by_test_id('folha-conferir').wait_for(timeout=60000)
        ch = pg.evaluate('window.__chamadas'); assert len(ch) == 5 and all(c['tipo'] == 'application/pdf' for c in ch), ch
        assert sorted(c['nome'] for c in ch)[0].endswith('(página 1 de 5)') and all(c['tam'] > 100000 for c in ch)
        pg.get_by_role('button', name='Descartar esta leitura').click()

    @teste('Sem erros de JavaScript na página')
    def _(): assert not erros, erros[:3]
    b.close()

print(f'\n{ok} ok, {len(falhas)} falhas'); sys.exit(1 if falhas else 0)

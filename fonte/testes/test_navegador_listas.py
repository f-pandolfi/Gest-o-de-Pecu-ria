# App 11.10: busca de brinco inteligente (a partir do 2º número), lista de animais com Nº, totais, peso e ordem, marcados em
# Para vender com quantidade e peso, PDFs das abas de Nascimentos e o dono corrigindo/excluindo pesagem na ficha (script 17).
import os, json, sys, urllib.request, re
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
def estado(): return srv('/__estado')
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:700])
    return deco
def esperar(cond, pg, ms=15000):
    import time; fim = time.time() + ms / 1000
    while time.time() < fim:
        try:
            if cond(): return True
        except Exception: pass
        pg.wait_for_timeout(250)
    raise AssertionError('condição não aconteceu a tempo')

srv('/__reset', 'POST')
def vaca(i, b, extra=None):
    d = {'id': i, 'brinco': b, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}
    d.update(extra or {}); return d
def nasc(i, b, sexo, data, mae=''):
    return {'tipo': 'nascimento', 'evento': {'id': i, 'tipo': 'nascimento', 'data': data, 'matrizId': mae, 'resultadoParto': 'Vivo', 'sexo': sexo, 'pesoNascer': '', 'brincoBezerro': b, 'pelagem': '', 'touroId': '', 'touroOutro': '', 'observacoes': '', 'createdAt': data + 'T10:00:00Z'}}
def pes(i, data, peso, cria='', mat='', b=''):
    return {'tipo': 'pesagem', 'evento': {'id': i, 'tipo': 'pesagem', 'data': data, 'criaId': cria, 'matrizId': mat, 'brinco': b, 'peso': peso, 'observacoes': '', 'createdAt': data + 'T10:00:00Z'}}
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [vaca('t-2194', 2194), vaca('t-2195', 2195), vaca('t-12194', 12194), vaca('t-4064', 4064)]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    nasc('t-n6901', 6901, 'Macho', '2026-02-01', 't-2194'), nasc('t-n6902', 6902, 'Macho', '2026-02-10', 't-2195'), nasc('t-n6903', 6903, 'Fêmea', '2026-02-20', 't-2195'),
    pes('t-p1', '2026-10-01', 480, '', 't-4064', '4064'), pes('t-p2', '2026-10-05', 250, 't-n6901', '', '6901'), pes('t-p3', '2026-10-05', 320, 't-n6902', '', '6902'),
]})

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)
    def abrir_busca(txt):
        pg.locator('[data-testid=buscar-animal] >> visible=true').click(); pg.get_by_label('Brinco do animal').fill(txt)
    def nav(rot):
        pg.locator('nav[aria-label="Telas (celular)"] button', has_text=re.compile(rot)).first.click(); pg.wait_for_timeout(500)
    def aba(rot):
        pg.get_by_role('tab', name=re.compile(rot)).first.click(); pg.wait_for_timeout(400)

    @teste('Busca com 1 número pede mais um; a partir do 2º já relaciona o que existe no cadastro')
    def _():
        abrir_busca('2')
        expect(pg.get_by_test_id('busca-msg')).to_contain_text('mais um número')
        pg.get_by_label('Brinco do animal').fill('21')
        pg.get_by_test_id('busca-comeca').wait_for()
        t = pg.get_by_test_id('busca-comeca').inner_text()
        assert '2194' in t and '2195' in t, t
        assert pg.get_by_test_id('busca-exato').count() == 0
        pg.get_by_label('Brinco do animal').fill('219')
        t = pg.get_by_test_id('busca-contem').inner_text()
        assert '12194' in t, t
        pg.screenshot(path=os.path.join(SAIDA, 'busca_inteligente.png'))

    @teste('Brinco completo: o exato vem primeiro e os parecidos (12194 tem 2194 no meio) vêm abaixo; Enter abre o exato')
    def _():
        pg.get_by_label('Brinco do animal').fill('2194')
        pg.get_by_test_id('busca-exato').wait_for()
        assert '2194' in pg.get_by_test_id('busca-exato').inner_text()
        assert '12194' in pg.get_by_test_id('busca-contem').inner_text()
        pg.keyboard.press('Enter')
        pg.wait_for_selector('.fx-tit'); assert 'Ficha do animal' in pg.locator('.fx-tit').inner_text()
        pg.get_by_role('button', name='Fechar').click()

    @teste('Rebanho: Nº na linha, totais por categoria, último peso na linha e ordem por peso')
    def _():
        nav('Rebanho'); pg.get_by_test_id('lista-totais').wait_for()
        qtd = int(pg.get_by_test_id('lista-qtd').inner_text()); assert qtd > 10, qtd
        linhas = pg.locator('.fx-li.fx-li-n'); assert linhas.count() >= 10
        assert linhas.first.locator('.fx-n').inner_text() == '1'
        assert pg.locator('[data-testid^=tot-]').count() >= 2
        pg.get_by_label('Filtrar pelo brinco').fill('4064')
        pg.wait_for_timeout(400)
        t = pg.locator('[data-testid=animal-4064]').first.inner_text()
        assert '480' in t, t
        pg.get_by_label('Filtrar pelo brinco').fill('')
        pg.get_by_test_id('lista-ordem').select_option('pesados')
        primeiro = pg.locator('.fx-li.fx-li-n').first.inner_text()
        assert '480' in primeiro or float(re.sub(r'[^0-9,]', '', primeiro.split('kg')[0].split()[-1]).replace(',', '.') or 0) > 0, primeiro
        assert 'peso' in pg.get_by_test_id('lista-peso').inner_text().lower() or 'kg' in pg.get_by_test_id('lista-peso').inner_text()
        pg.screenshot(path=os.path.join(SAIDA, 'rebanho_totais.png'))

    @teste('Rebanho: PDF da lista com os pesos')
    def _():
        with pg.expect_download() as d: pg.get_by_test_id('lista-pdf').click()
        arq = d.value.path(); assert open(arq, 'rb').read(5) == b'%PDF-'

    @teste('Rebanho > Crias: chips com quantidade (machos e fêmeas) e ordem do brinco')
    def _():
        pg.get_by_role('tab', name=re.compile('^Crias')).click(); pg.wait_for_timeout(400)
        t = pg.locator('.fx-chips').first.inner_text(); assert re.search(r'Na fazenda\s*\d+', t.replace('\n', ' ')), t
        t2 = pg.locator('.fx-chips').nth(1).inner_text(); assert re.search(r'Machos\s*\d+', t2.replace('\n', ' ')), t2

    @teste('Nascimentos > Crias: totais (machos, fêmeas, kg) e PDF com os dados da cria e o peso')
    def _():
        nav('Nascim'); aba('^Crias')
        pg.get_by_test_id('crias-totais').wait_for()
        t = pg.get_by_test_id('crias-totais').inner_text().lower(); assert 'machos' in t and 'fêmeas' in t and 'kg' in t, t
        with pg.expect_download() as d: pg.get_by_test_id('pdf-crias').click()
        assert open(d.value.path(), 'rb').read(5) == b'%PDF-'
        assert pg.locator('.led-n').count() >= 2

    @teste('Nascimentos > Nascimentos: PDF do ano com peso')
    def _():
        aba('^Nascimentos')
        pg.get_by_test_id('pdf-nascimentos').wait_for()
        with pg.expect_download() as d: pg.get_by_test_id('pdf-nascimentos').click()
        assert open(d.value.path(), 'rb').read(5) == b'%PDF-'

    @teste('Dono entra com a senha de teste')
    def _():
        pg.get_by_role('button', name='Entrar como proprietário').first.click()
        for ch in PIN: pg.locator('#pin').press(ch)
        pg.get_by_role('button', name='Entrar', exact=True).click(); pg.locator('text=DONO >> visible=true').wait_for()

    @teste('Para vender: ao marcar, mostra a quantidade e o peso total (e a média), e o PDF sai com os marcados')
    def _():
        nav('Nascim'); aba('Para vender')
        pg.get_by_role('button', name=re.compile('Todos|todos')).first.click(); pg.wait_for_timeout(300)
        assert pg.get_by_test_id('vender-resumo').count() == 0
        pg.get_by_label('Marcar 6901').check(); pg.get_by_label('Marcar 6902').check()
        pg.get_by_test_id('vender-resumo').wait_for()
        assert pg.get_by_test_id('vender-qtd').inner_text() == '2'
        kg = pg.get_by_test_id('vender-kg').inner_text(); assert '570' in kg, kg
        assert '285' in pg.get_by_test_id('vender-media').inner_text()
        pg.screenshot(path=os.path.join(SAIDA, 'vender_marcados.png'))
        pg.get_by_label('Marcar 6901').uncheck()
        esperar(lambda: pg.get_by_test_id('vender-qtd').inner_text() == '1', pg)
        assert '320' in pg.get_by_test_id('vender-kg').inner_text()
        with pg.expect_download() as d: pg.get_by_test_id('pdf-vender').click()
        assert open(d.value.path(), 'rb').read(5) == b'%PDF-'

    @teste('Ficha da vaca: o dono vê as pesagens, corrige o peso e a planilha recebe a mudança')
    def _():
        abrir_busca('4064'); pg.keyboard.press('Enter'); pg.get_by_test_id('pesagens-dono').wait_for()
        pg.get_by_test_id('pesagens-dono').locator('summary').click()
        pg.get_by_test_id('pesagem-editar').first.click()
        pg.get_by_label('Peso da pesagem').fill('490'); pg.get_by_test_id('pesagem-salvar').click()
        esperar(lambda: next(x for x in estado()['eventos'] if x['id'] == 't-p1')['peso'] == 490, pg)
        expect(pg.get_by_test_id('pesagem-msg')).to_contain_text('corrigida')

    @teste('Excluir pesagem pede confirmação, tira da ficha e a planilha guarda a cópia em Excluidos')
    def _():
        pg.get_by_test_id('pesagens-dono').locator('summary').click() if pg.get_by_test_id('pesagem-excluir').count() == 0 else None
        pg.get_by_test_id('pesagem-excluir').first.click()
        assert 'cópia' in pg.get_by_test_id('pesagens-dono').inner_text()
        assert any(x['id'] == 't-p1' for x in estado()['eventos']), 'ainda não excluiu antes de confirmar'
        pg.get_by_test_id('pesagem-confirmar-excluir').click()
        esperar(lambda: not any(x['id'] == 't-p1' for x in estado()['eventos']), pg)
        pg.screenshot(path=os.path.join(SAIDA, 'excluir_pesagem.png'))
        pg.get_by_role('button', name='Fechar').click(); pg.wait_for_timeout(300)

    @teste('Filtro do Rebanho: 1 número só os que começam; a partir do 2º acha também o meio (194 acha 2194 e 12194)')
    def _():
        nav('Rebanho'); pg.get_by_label('Filtrar pelo brinco').fill('1')
        pg.wait_for_timeout(400)
        assert pg.locator('[data-testid=animal-2194]').count() == 0
        pg.get_by_label('Filtrar pelo brinco').fill('194'); pg.wait_for_timeout(400)
        assert pg.locator('[data-testid=animal-2194]').count() >= 1 and pg.locator('[data-testid=animal-12194]').count() >= 1
        pg.get_by_label('Filtrar pelo brinco').fill('')

    @teste('Ficha da vaca com parto: não deixa excluir e manda usar a baixa')
    def _():
        abrir_busca('2195'); pg.keyboard.press('Enter'); pg.get_by_test_id('excluir-animal').wait_for()
        pg.get_by_test_id('excluir-animal').locator('summary').click()
        t = pg.get_by_test_id('excluir-animal-bloqueio').inner_text(); assert 'parto' in t and 'Alterar situação' in t, t
        assert pg.get_by_test_id('excluir-animal-abrir').count() == 0
        pg.get_by_role('button', name='Fechar').click()

    @teste('Dono exclui a vaca 12194 (lançada por engano): confirma, some do app e da planilha, cópia em Excluidos')
    def _():
        assert any(m['id'] == 't-12194' for m in estado()['matrizes'])
        abrir_busca('12194'); pg.keyboard.press('Enter'); pg.get_by_test_id('excluir-animal').wait_for()
        pg.get_by_test_id('excluir-animal').locator('summary').click()
        pg.get_by_test_id('excluir-animal-abrir').click()
        assert any(m['id'] == 't-12194' for m in estado()['matrizes']), 'ainda não apagou antes de confirmar'
        pg.screenshot(path=os.path.join(SAIDA, 'excluir_animal.png'))
        pg.get_by_test_id('excluir-animal-confirmar').click()
        esperar(lambda: not any(m['id'] == 't-12194' for m in estado()['matrizes']), pg)
        expect(pg.get_by_test_id('excluir-animal-msg')).to_contain_text('Excluído')
        e = estado()
        assert any(m['id'] == 't-2194' for m in e['matrizes']), 'as outras ficam'
        pg.get_by_role('button', name='Fechar').click()
        abrir_busca('12194'); pg.wait_for_timeout(500)
        assert pg.locator('[data-testid=animal-12194]').count() == 0
        pg.get_by_role('button', name='Fechar').click()

    @teste('Sem erros de tela')
    def _():
        assert not erros, erros
    b.close()
print(f'{ok} ok, {len(falhas)} falha(s)')
sys.exit(1 if falhas else 0)

# Testes de navegador do app 11.5: data do toque nas telas e relatórios, e o relatório "Animais que não passaram no curral"
# (Relatórios > Curral e Inventário > Não passaram). Rodar com o servidor de teste no ar (script v15).
import os, json, sys, urllib.request
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('BASE', 'http://localhost:8765')
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
ok = 0; falhas = []
def srv(c, m='GET', corpo=None):
    dados = json.dumps(corpo).encode() if corpo is not None else (b'' if m == 'POST' else None)
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=dados)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def teste(nome):
    def deco(fn):
        global ok
        try:
            fn(); ok += 1; print('  ok', nome)
        except Exception as ex:
            falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:700])
    return deco
def nav(pg, nome):
    nm = 'Telas (celular)' if pg.viewport_size['width'] < 900 else 'Telas'
    pg.get_by_role('navigation', name=nm).get_by_role('button', name=nome).click()
def aba(pg, nome): pg.get_by_role('tab', name=nome).first.click()

srv('/__reset', 'POST')
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    # m5 (vazia): toque antes da conferência, não passou no curral. m1 passou no curral em 31/10.
    {'tipo': 'diagnostico', 'evento': {'id': 'dx5', 'tipo': 'diagnostico', 'data': '2026-09-20', 'matrizId': 'm5', 'resultado': 'Vazia', 'toqueId': 'TX'}},
    {'tipo': 'manejo', 'evento': {'id': 'mjc1', 'tipo': 'manejo', 'etapa': 'Geral', 'data': '2026-10-31', 'lote': 'Maternidade', 'descricao': 'Vermífugo teste', 'presentes': 'm1', 'foraDoLote': '[]'}},
]})

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note')

    @teste('Rodapé mostra a versão do app (11.x)')
    def _():
        assert 'app 11.' in pg.locator('.foot-note').inner_text()

    @teste('Diagnóstico > Cheias: linha e detalhe mostram a data do toque')
    def _():
        nav(pg, 'Diagnóstico'); aba(pg, 'Cheias')
        lin = pg.get_by_test_id('cheia-3019')
        expect(lin.get_by_test_id('toque-data')).to_contain_text('toque 09/05/26 Cheia (120 d)')
        lin.click()
        expect(pg.get_by_test_id('ultimo-toque-cheia')).to_contain_text('Último toque: 09/05/26 Cheia (120 d)')

    @teste('Diagnóstico > Vazias: data do toque; sem toque aparece escrito')
    def _():
        aba(pg, 'Vazias')
        expect(pg.get_by_test_id('vazia-3005').get_by_test_id('toque-data')).to_contain_text('toque 20/09/26 Vazia')
        expect(pg.get_by_test_id('vazia-3006').get_by_test_id('toque-data')).to_contain_text('sem toque lançado')
        pg.get_by_test_id('vazia-3005').click()
        expect(pg.get_by_test_id('ultimo-toque-vazia')).to_contain_text('Último toque: 20/09/26 Vazia')

    @teste('Produtividade: coluna Último toque com data e resultado')
    def _():
        nav(pg, 'Produtividade')
        expect(pg.get_by_test_id('tabela-produtividade')).to_contain_text('Último toque')
        expect(pg.get_by_test_id('prod-3019').get_by_test_id('prod-toque')).to_contain_text('09/05/26')
        expect(pg.get_by_test_id('prod-3019').get_by_test_id('prod-toque')).to_contain_text('Cheia')
        expect(pg.get_by_test_id('prod-3006').get_by_test_id('prod-toque')).to_contain_text('sem toque')
        with pg.expect_download() as d: pg.get_by_test_id('pdf-lista').click()
        caminho = os.path.join(SAIDA, 'produtividade_toque.pdf'); d.value.save_as(caminho); assert os.path.getsize(caminho) > 2000

    @teste('Relatórios (funcionário): Prenhas e Vazias trazem a data do toque')
    def _():
        nav(pg, 'Relatórios'); aba(pg, 'Prenhas')
        tx = pg.locator('.sheet.pad').inner_text()
        assert 'data do toque' in tx.lower() and '09/05/26' in tx and 'resultado do toque' in tx.lower(), tx[:400]
        aba(pg, 'Vazias')
        tx = pg.locator('.sheet.pad').inner_text()
        assert 'data do toque' in tx.lower() and '20/09/26' in tx, tx[:400]

    @teste('Relatórios > Curral: funcionário vê, com toque, previsão e O que fazer; PDF em paisagem')
    def _():
        aba(pg, 'Curral')
        corpo = pg.locator('.sheet.pad')
        expect(corpo).to_contain_text('Animais que não passaram no curral')
        expect(corpo).to_contain_text('Rodada 1: desde 01/10/26')
        expect(corpo).to_contain_text('Resumo por categoria')
        expect(corpo).to_contain_text('Vacas que não passaram')
        tx = corpo.inner_text()
        for t in ('Data do toque', 'Resultado do toque', 'Previsão de parto', 'Último parto', 'Última vez que apareceu', 'O que fazer', 'Anotação do curral', '3005', '20/09/26'):
            assert t.lower() in tx.lower(), t
        assert '3001' not in pg.locator('section:has(h2:has-text("Vacas que não passaram")) tbody td.mono').all_inner_texts(), 'a 3001 passou no curral'
        with pg.expect_download() as d: pg.get_by_role('button', name='PDF').click()
        caminho = os.path.join(SAIDA, 'nao_passaram_relatorios.pdf'); d.value.save_as(caminho); assert os.path.getsize(caminho) > 4000
        info = pg.evaluate('window.__ultimoPDF'); assert info['paginas'] >= 1, info
        pg.screenshot(path=os.path.join(SAIDA, 'v115_curral_celular.png'), full_page=False)

    @teste('Inventário > Não passaram: filtros por categoria e lote, PDF')
    def _():
        nav(pg, 'Inventário'); aba(pg, 'Não passaram')
        painel = pg.get_by_test_id('inv-faltam')
        expect(painel).to_contain_text('Vacas que não passaram')
        antes = painel.locator('section h2').count()
        pg.get_by_test_id('faltam-cat').select_option('vaca')
        expect(painel).not_to_contain_text('Mamando que não passaram')
        expect(painel).to_contain_text('Vacas que não passaram')
        pg.get_by_test_id('faltam-lote').select_option('Solteiras')
        tx = painel.inner_text(); assert '3006' in tx and '3005' not in tx, tx[:600]
        with pg.expect_download() as d: pg.get_by_test_id('inv-pdf-faltam').click()
        assert d.value.suggested_filename.startswith('nao-passaram-no-curral'), d.value.suggested_filename
        caminho = os.path.join(SAIDA, 'nao_passaram_inventario.pdf'); d.value.save_as(caminho); assert os.path.getsize(caminho) > 3000

    @teste('Inventário > Animais: situação mostra o toque com a data')
    def _():
        aba(pg, 'Animais'); pg.get_by_label('Buscar brinco no inventário').fill('3005')
        expect(pg.get_by_test_id('inv-3005')).to_contain_text('toque 20/09/26 Vazia')

    @teste('Celular sem rolagem lateral na página; PC mostra a tabela larga; sem erros')
    def _():
        aba(pg, 'Não passaram')
        w = pg.evaluate('document.documentElement.scrollWidth'); assert w <= 390, w
        pg.set_viewport_size({'width': 1366, 'height': 900}); pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(SAIDA, 'v115_nao_passaram_pc.png'), full_page=False)
        assert not erros, erros

    b.close()

print(f'{ok} ok, {len(falhas)} falhas')
sys.exit(1 if falhas else 0)

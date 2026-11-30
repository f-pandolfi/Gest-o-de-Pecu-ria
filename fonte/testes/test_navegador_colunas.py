# App 11.13: tela Rebanho com as colunas "Último manejo" (nome e data) e "Lote" (computador: colunas com cabeçalho; celular: segunda linha).
import os, json, sys, urllib.request, re
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect
BASE = os.environ.get('BASE', 'http://localhost:8767')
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
def vaca(i, b, extra=None):
    d = {'id': i, 'brinco': b, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': '', 'dataBaixa': '', 'motivoBaixa': ''}
    d.update(extra or {}); return d
def nasc(i, b, sexo, data, mae='', obs=''):
    return {'tipo': 'nascimento', 'evento': {'id': i, 'tipo': 'nascimento', 'data': data, 'matrizId': mae, 'resultadoParto': 'Vivo', 'sexo': sexo, 'pesoNascer': '', 'brincoBezerro': b, 'pelagem': '', 'touroId': '', 'touroOutro': '', 'observacoes': obs, 'createdAt': data + 'T10:00:00Z'}}
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [
    vaca('c-7001', 7001, {'lote': 'Maternidade'}), vaca('c-7002', 7002, {'lote': ''}), vaca('c-4064', 4064, {'lote': 'Solteiras'}),
]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    nasc('c-n8001', 8001, 'Fêmea', '2026-11-01', 'c-7001'),
    nasc('c-h4064', 4064, 'Fêmea', '2024-10-22', '', 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · mesmo número da vaca 4064 do cadastro (outro animal)'),
    {'tipo': 'manejo', 'evento': {'id': 'c-mj1', 'tipo': 'manejo', 'etapa': 'Geral', 'data': '2026-10-10', 'lote': 'Paridas', 'descricao': 'Vermífugo', 'presentes': 'c-7001,c-4064'}},
    {'tipo': 'manejo', 'evento': {'id': 'c-mj2', 'tipo': 'manejo', 'etapa': 'Geral', 'data': '2026-11-14', 'lote': 'Maternidade', 'descricao': 'Conferência', 'presentes': 'c-7001'}},
]})

def linha(pg, brinco, rot):
    return pg.locator(f'[data-testid=animal-{brinco}]', has_text=re.compile(rot, re.I)).first

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1280, 'height': 900}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)
    def nav(rot):
        loc = pg.locator('nav button', has_text=re.compile(rot)).locator('visible=true').first
        loc.click(); pg.wait_for_timeout(500)

    @teste('Computador: cabeçalho com Último manejo e Lote, e cada linha com nome e data do manejo')
    def _():
        nav('Rebanho'); pg.get_by_test_id('lista-totais').wait_for()
        cab = pg.get_by_test_id('lista-cabecalho').inner_text().lower()
        assert 'último manejo' in cab and 'lote' in cab, cab
        v = pg.locator('[data-testid=animal-7001]').first
        t = v.inner_text().lower()
        assert 'conferência' in t and '14/11/26' in t, t           # o manejo mais recente da vaca 7001
        assert 'maternidade' in v.locator('[data-testid=lote-linha]').inner_text().lower()
        # as colunas ficam lado a lado (mesma altura) no computador
        a = v.locator('[data-testid=ult-manejo]').bounding_box(); l = v.locator('[data-testid=lote-linha]').bounding_box(); two = v.locator('.fx-two').bounding_box()
        assert a['y'] < l['y'] + l['height'] and l['y'] < a['y'] + a['height'] and l['x'] > a['x'] + 40 and a['x'] > two['x'] + 40, (a, l, two)  # mesma faixa de altura, lado a lado
        pg.screenshot(path=os.path.join(SAIDA, 'rebanho_colunas_pc.png'))

    @teste('Vaca sem manejo mostra "nenhum manejo registrado" e sem lote mostra "sem lote"')
    def _():
        t = pg.locator('[data-testid=animal-7002]').first
        assert 'nenhum manejo registrado' in t.locator('[data-testid=ult-manejo]').inner_text().lower()
        assert 'sem lote' in t.locator('[data-testid=lote-linha]').inner_text().lower()

    @teste('Bezerro mamando mostra o lote da mãe (ao pé)')
    def _():
        t = pg.locator('[data-testid=animal-8001]').first
        assert 'maternidade (ao pé)' in t.locator('[data-testid=lote-linha]').inner_text().lower(), t.inner_text()

    @teste('Número repetido: vaca 4064 mostra o manejo de 10/10 e não confunde com a cria a confirmar de mesmo número')
    def _():
        todos = pg.locator('[data-testid=animal-4064]')
        textos = [todos.nth(i).inner_text().lower() for i in range(todos.count())]
        vaca_ = [t for t in textos if 'vermífugo' in t]
        assert len(vaca_) == 1 and '10/10/26' in vaca_[0] and 'solteiras' in vaca_[0], textos

    @teste('Ficha continua abrindo pelo toque na linha')
    def _():
        pg.locator('[data-testid=animal-7001]').first.click()
        pg.wait_for_selector('.fx-tit'); assert 'Ficha do animal' in pg.locator('.fx-tit').inner_text()
        pg.get_by_role('button', name='Fechar').click()

    @teste('PDF da lista traz as colunas de manejo e lote')
    def _():
        with pg.expect_download() as d: pg.get_by_test_id('lista-pdf').click()
        d.value.save_as(os.path.join(SAIDA, 'rebanho_colunas.pdf'))
        assert os.path.getsize(os.path.join(SAIDA, 'rebanho_colunas.pdf')) > 2000

    @teste('Celular: as duas informações ficam numa segunda linha da linha do animal, sem cabeçalho')
    def _():
        pg.set_viewport_size({'width': 390, 'height': 844}); pg.wait_for_timeout(400)
        assert not pg.get_by_test_id('lista-cabecalho').is_visible()
        v = pg.locator('[data-testid=animal-7001]').first
        a = v.locator('[data-testid=ult-manejo]'); l = v.locator('[data-testid=lote-linha]')
        assert a.is_visible() and l.is_visible()
        two = v.locator('.fx-two').bounding_box(); ab = a.bounding_box(); lb = l.bounding_box()
        assert ab['y'] > two['y'] + two['height'] - 4 and abs(ab['y'] - lb['y']) < 6, (two, ab, lb)
        assert 'último manejo' in a.inner_text().lower() and 'lote' in l.inner_text().lower()   # legendas pequenas aparecem no celular
        assert v.bounding_box()['width'] <= 392
        pg.screenshot(path=os.path.join(SAIDA, 'rebanho_colunas_celular.png'))

    @teste('Sem erros de tela')
    def _():
        assert not erros, erros
    b.close()

print(f'\n{ok} ok, {len(falhas)} falhas'); sys.exit(1 if falhas else 0)

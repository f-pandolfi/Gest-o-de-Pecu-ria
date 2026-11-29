# App 11.7: o dono reativa um animal vendido pela ficha (vaca, cria) e a planilha recebe a baixa desfeita
# e o vínculo da venda solto; funcionário não vê o botão; número repetido pede confirmação.
import os, json, sys, urllib.request
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect
BASE = os.environ.get('BASE', 'http://localhost:8765')
PIN = '1537'  # senha de teste do simulador local (a mesma dos outros testes de navegador)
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
e0 = estado()
for b in ('1004', '4064', '2037'):
    assert not any(str(m['brinco']) == b for m in e0['matrizes']), f'o exemplo já tem {b}'
# vaca 1004 vendida (venda de 2025, item ligado), vaca 4064 vendida com a novilha 4064 ativa, e cria do histórico 2037 vendida pelo item
srv('/exec', 'POST', {'action': 'upsertMatrizes', 'matrizes': [
    {'id': 'reb-1004', 'brinco': 1004, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vendida', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': 'Venda', 'dataBaixa': '2025-03-17', 'motivoBaixa': 'Venda'},
    {'id': 'reb-4064', 'brinco': 4064, 'categoria': 'Vaca', 'raca': 'Nelore', 'lote': 'Paridas', 'dataNascimento': '', 'partosAnteriores': 0, 'status': 'Vendida', 'createdAt': '2026-08-13T14:35:16.579Z', 'destino': 'Venda', 'dataBaixa': '2026-01-21', 'motivoBaixa': 'Venda'},
    {'id': 'cria-hist-4064-20241022', 'brinco': 4064, 'categoria': 'Novilha', 'raca': 'Nelore', 'lote': 'NOVILHAS', 'dataNascimento': '2024-10-22', 'partosAnteriores': 0, 'status': 'Vazia', 'createdAt': '2026-10-30T14:35:16.579Z', 'destino': 'Matriz', 'dataBaixa': '', 'motivoBaixa': ''}]})
srv('/exec', 'POST', {'action': 'appendEventos', 'itens': [
    {'tipo': 'nascimento', 'evento': {'id': 'hist-4064-20241022', 'tipo': 'nascimento', 'data': '2024-10-22', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '4064', 'observacoes': 'Histórico (planilha REBANHO 2026) · situação: NA FAZENDA · raça Nelore'}},
    {'tipo': 'nascimento', 'evento': {'id': 'hist-2037-20220129', 'tipo': 'nascimento', 'data': '2022-01-29', 'matrizId': '', 'resultadoParto': 'Vivo', 'sexo': 'Fêmea', 'brincoBezerro': '2037', 'observacoes': 'Histórico (planilha REBANHO 2026) · situação: A CONFIRMAR · raça Nelore'}},
    {'tipo': 'venda', 'evento': {'id': 'v-a', 'tipo': 'venda', 'data': '2025-03-17', 'categoria': 'Venda por peso', 'animais': '2 animais: 2 Vaca', 'qtd': 2, 'pesoTotal': 659, 'valorKg': 8.5, 'valorArroba': 127.5, 'valorTotal': 5601.5, 'frete': '', 'comprador': 'Heitor', 'createdAt': '2026-11-29T12:00:00.000Z'}},
    {'tipo': 'vendaitem', 'evento': {'id': 'v-a-1', 'tipo': 'vendaitem', 'vendaId': 'v-a', 'data': '2025-03-17', 'brinco': '1004', 'tipoAnimal': 'Vaca', 'peso': 276, 'valorKg': 8.5, 'valor': 2346, 'criaId': '', 'matrizId': 'reb-1004', 'comprador': 'Heitor', 'createdAt': '2026-11-29T12:00:00.000Z'}},
    {'tipo': 'vendaitem', 'evento': {'id': 'v-a-2', 'tipo': 'vendaitem', 'vendaId': 'v-a', 'data': '2025-03-17', 'brinco': '2037', 'tipoAnimal': 'Vaca', 'peso': 383, 'valorKg': 8.5, 'valor': 3255.5, 'criaId': 'hist-2037-20220129', 'matrizId': '', 'comprador': 'Heitor', 'createdAt': '2026-11-29T12:00:00.000Z'}},
    {'tipo': 'venda', 'evento': {'id': 'v-b', 'tipo': 'venda', 'data': '2026-01-21', 'categoria': 'Venda por peso', 'animais': '1 animais: 1 Vaca', 'qtd': 1, 'pesoTotal': 300, 'valorKg': 8.9, 'valorArroba': 133.5, 'valorTotal': 2670, 'frete': '', 'comprador': 'Alao', 'createdAt': '2026-11-29T12:00:00.000Z'}},
    {'tipo': 'vendaitem', 'evento': {'id': 'v-b-1', 'tipo': 'vendaitem', 'vendaId': 'v-b', 'data': '2026-01-21', 'brinco': '4064', 'tipoAnimal': 'Vaca', 'peso': 300, 'valorKg': 8.9, 'valor': 2670, 'criaId': '', 'matrizId': 'reb-4064', 'comprador': 'Alao', 'createdAt': '2026-11-29T12:00:00.000Z'}}]})

def item(e, i): return next(x for x in e['eventos'] if x['id'] == i)
def mat(e, i): return next(x for x in e['matrizes'] if x['id'] == i)

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo')
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(3000)
    def abrir_ficha(brinco):
        pg.locator('[data-testid=buscar-animal] >> visible=true').click(); pg.get_by_label('Brinco do animal').fill(brinco); pg.keyboard.press('Enter')

    @teste('Funcionário (sem senha) não vê o botão de reativar na ficha da vaca vendida')
    def _():
        abrir_ficha('1004')
        pg.wait_for_selector('.fx-sobre')
        assert pg.get_by_test_id('reativar-abrir').count() == 0
        pg.get_by_role('button', name='Fechar').click()

    @teste('Dono entra com a senha de teste')
    def _():
        pg.get_by_role('button', name='Entrar como proprietário').first.click()
        for ch in PIN: pg.locator('#pin').press(ch)
        pg.get_by_role('button', name='Entrar', exact=True).click(); pg.locator('text=DONO >> visible=true').wait_for()

    @teste('Dono reativa a vaca 1004: baixa desfeita na planilha e item da venda solto, mas mantido com peso e valor')
    def _():
        abrir_ficha('1004')
        pg.get_by_test_id('reativar-abrir').wait_for()
        pg.screenshot(path=os.path.join(SAIDA, 'reativar_ficha.png'))
        pg.get_by_test_id('reativar-abrir').click()
        pg.get_by_test_id('reativar-painel').wait_for()
        pg.locator('select[aria-label="Status ao reativar"]').select_option('Cheia')
        pg.screenshot(path=os.path.join(SAIDA, 'reativar_painel.png'))
        pg.get_by_test_id('reativar-gravar').click()
        esperar(lambda: mat(estado(), 'reb-1004')['status'] == 'Cheia', pg)
        e = estado(); m = mat(e, 'reb-1004'); it = item(e, 'v-a-1')
        assert m['destino'] == '' and m['dataBaixa'] == '' and m['motivoBaixa'] == '', m
        assert it['matrizId'] == '' and it['criaId'] == '' and it['peso'] == 276 and it['valor'] == 2346 and it['brinco'] == '1004', it
        assert item(e, 'v-a')['valorTotal'] == 5601.5
        expect(pg.locator('.fx-sobre')).to_contain_text('Cheia')
        assert pg.get_by_test_id('reativar-abrir').count() == 0
        pg.get_by_role('button', name='Fechar').click()

    @teste('Dono reativa a cria 2037 vendida pelo item: o item solta a cria e ela volta a ser ativa')
    def _():
        abrir_ficha('2037')
        pg.get_by_test_id('reativar-abrir').wait_for()
        pg.get_by_test_id('reativar-abrir').click(); pg.get_by_test_id('reativar-gravar').click()
        esperar(lambda: item(estado(), 'v-a-2')['criaId'] == '', pg)
        e = estado(); assert item(e, 'v-a-2')['peso'] == 383
        pg.wait_for_timeout(800)
        assert pg.get_by_test_id('reativar-abrir').count() == 0, 'depois de reativada a cria não aparece mais como vendida'
        pg.get_by_role('button', name='Fechar').click()

    @teste('Vaca 4064 vendida com novilha 4064 ativa: pede confirmação do número repetido e só então reativa; a novilha não é mexida')
    def _():
        abrir_ficha('4064')
        # a busca pode listar 2 animais com o número 4064: escolhe a vaca vendida
        if pg.locator('[data-testid="reativar-abrir"]').count() == 0:
            pg.get_by_text('Vendida').first.click()
        pg.get_by_test_id('reativar-abrir').wait_for()
        pg.get_by_test_id('reativar-abrir').click(); pg.get_by_test_id('reativar-gravar').click()
        erro = pg.get_by_test_id('reativar-erro'); erro.wait_for()
        assert 'novilha ativa com o brinco 4064' in erro.inner_text(), erro.inner_text()
        pg.wait_for_timeout(800)
        assert mat(estado(), 'reb-4064')['status'] == 'Vendida', 'sem confirmar, nada muda'
        pg.screenshot(path=os.path.join(SAIDA, 'reativar_repetido.png'))
        pg.get_by_test_id('reativar-mesmo-assim').click()
        esperar(lambda: mat(estado(), 'reb-4064')['status'] == 'Vazia', pg)
        e = estado()
        assert item(e, 'v-b-1')['matrizId'] == '' and item(e, 'v-b-1')['peso'] == 300
        nov = mat(e, 'cria-hist-4064-20241022'); assert nov['status'] == 'Vazia' and nov['destino'] == 'Matriz', nov

    @teste('Planilha recebeu só atualizarCampos (vendaitem) e upsertMatrizes (nenhuma exclusão)')
    def _():
        acoes = [x.get('action') for x in estado()['posts']]
        assert 'excluirEventos' not in acoes, acoes

    @teste('Sem erros de JavaScript na tela')
    def _(): assert not erros, erros
    b.close()

print(f'reativar: {ok} ok, {len(falhas)} falha(s)')
sys.exit(1 if falhas else 0)

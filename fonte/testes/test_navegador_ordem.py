# App 11.16: o último brinco lançado fica no TOPO das listas de lançamento (Pesar, Vendas, Manejo geral, Indução, Toque,
# Protocolo, Vacinação/curral). Rodar com o servidor de teste no ar (script v16 serve): node testes/servidor.cjs 8765
import os, json, urllib.request
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/opt/pw-browsers')
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get('BASE', 'http://localhost:8765')
SAIDA = os.path.join(os.path.dirname(__file__), 'saida'); os.makedirs(SAIDA, exist_ok=True)
PIN = '1537'
ok = 0; falhas = []
def srv(c, m='GET'):
    with urllib.request.urlopen(urllib.request.Request(BASE + c, method=m, data=b'' if m == 'POST' else None)) as r:
        t = r.read().decode(); return json.loads(t) if t.startswith('{') else t
def teste(nome):
    def deco(fn):
        global ok
        try: fn(); ok += 1; print('  ok', nome)
        except Exception as ex: falhas.append((nome, ex)); print('  FALHOU', nome, '->', repr(ex)[:700])
    return deco
def nav(pg, nome):
    pg.get_by_role('navigation', name='Telas (celular)').get_by_role('button', name=nome).click()
def aba(pg, nome): pg.get_by_role('tab', name=nome).first.click()
def entrar_dono(pg):
    pg.get_by_role('button', name='Entrar como proprietário').first.click()
    for ch in PIN: pg.locator('#pin').press(ch)
    pg.get_by_role('button', name='Entrar', exact=True).click()
    pg.locator('text=DONO >> visible=true').wait_for()
def brincos_do_topo(pg, seletor):
    return [t.strip() for t in pg.locator(seletor).evaluate_all("els => els.map(e => e.textContent)")]
def ultimos(pg):
    """brincos do quadro 'Últimos', do mais novo para o mais antigo"""
    return pg.get_by_test_id('ultimos-marcados').locator('.ult-lin .b').all_inner_texts()

srv('/__reset', 'POST')
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, locale='pt-BR', timezone_id='America/Sao_Paulo', accept_downloads=True)
    pg = ctx.new_page(); erros = []; pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.goto(BASE + '/'); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(2500)

    @teste('Pesar: o último brinco digitado fica no topo e cada linha mostra o número de entrada')
    def _():
        nav(pg, 'Nascimentos'); aba(pg, 'Pesar')
        for br, kg in [('6502', 210), ('6504', 215), ('6505', 190)]:
            pg.locator('#pesar-brinco').fill(br); pg.locator('#pesar-brinco').press('Enter')
            pg.locator('#pesar-peso').fill(str(kg)); pg.locator('#pesar-peso').press('Enter')
        lin = pg.get_by_test_id('lista-pesar').locator('.item-lin')
        assert lin.count() == 3
        txt = [t.strip() for t in lin.locator('.t b').all_inner_texts()]
        assert txt[0].startswith('3.') and '6505' in txt[0], txt
        assert txt[2].startswith('1.') and '6502' in txt[2], txt
        # o botão Gravar continua contando tudo
        expect(pg.get_by_role('button', name='Gravar 3 pesagem(ns)')).to_be_visible()

    @teste('Manejo geral: quadro "Últimos lançados" no topo; brinco de fora e sem cadastro também, o mais novo primeiro')
    def _():
        e0 = srv('/__estado')
        paridas = sorted([m for m in e0['matrizes'] if m['lote'] == 'Paridas'], key=lambda m: int(m['brinco']))
        solteira = next(m for m in e0['matrizes'] if m['lote'] == 'Solteiras')
        nav(pg, 'Manejo'); aba(pg, 'Geral')
        pg.get_by_role('button', name='Novo manejo').click()
        pg.locator('#mg-lote').select_option('Paridas')
        campo = pg.get_by_label('Brinco para conferir')
        def dig(x): campo.fill(str(x)); campo.press('Enter')
        for m in [paridas[3], paridas[1], paridas[2]]: dig(m['brinco'])
        assert ultimos(pg)[:3] == [paridas[2]['brinco'], paridas[1]['brinco'], paridas[3]['brinco']], ultimos(pg)
        dig(solteira['brinco']); dig('99999'); dig('99998')
        u = ultimos(pg)
        assert u[:3] == ['99998', '99999', solteira['brinco']], u
        # a numeração do quadro segue a ordem de entrada (o maior é o último)
        n = pg.get_by_test_id('ultimos-marcados').locator('.ult-lin .ult-n').all_inner_texts()
        assert n[0] == '6.', n
        # só 5 aparecem; "Ver todos" abre o resto
        assert len(u) == 5, u
        pg.get_by_test_id('ultimos-todos').click()
        assert len(ultimos(pg)) == 6
        # lista "sem cadastro" também com o último no topo
        sc = [t.strip() for t in pg.get_by_test_id('fora-lote').locator('.fora-top .b').all_inner_texts()]
        assert sc[-2:] == ['99998', '99999'], sc
        # desmarcar pelo quadro tira o brinco da lista de baixo também
        pg.get_by_role('button', name=f"Desfazer o lançamento do {paridas[3]['brinco']}").click()
        assert paridas[3]['brinco'] not in ultimos(pg)
        expect(pg.get_by_role('button', name=f"Marcar {paridas[3]['brinco']}")).to_be_visible()
        pg.get_by_role('button', name='Voltar (o rascunho fica guardado)').click()

    @teste('Rascunho do manejo geral guarda a ordem: depois de recarregar o último continua no topo')
    def _():
        pg.reload(); pg.wait_for_selector('.foot-note'); pg.wait_for_timeout(2500)
        nav(pg, 'Manejo'); aba(pg, 'Geral')
        pg.get_by_role('button', name='Novo manejo').click() if pg.get_by_role('button', name='Novo manejo').count() else None
        pg.get_by_test_id('ultimos-marcados').wait_for()
        assert ultimos(pg)[0] == '99998', ultimos(pg)
        pg.get_by_role('button', name='Voltar (o rascunho fica guardado)').click()

    entrar_dono(pg)

    @teste('Vendas: "Adicionar animal" fica em cima e a linha nova aparece no topo com o número seguinte')
    def _():
        nav(pg, 'Nascimentos'); aba(pg, 'Vendas')
        pg.get_by_role('button', name='Adicionar animal').click()
        pg.get_by_role('button', name='Adicionar animal').click()
        lin = pg.get_by_test_id('linha-venda')
        assert lin.count() == 3
        assert 'número 3' in lin.first.inner_text().lower() and 'número 1' in lin.last.inner_text().lower()
        # o foco vai para a linha nova (a do topo)
        foco = pg.evaluate("document.activeElement && document.activeElement.id")
        assert foco and foco.startswith('v-b-'), foco
        lin.first.locator('input[id^=v-b-]').fill('6501')
        assert pg.get_by_test_id('linha-venda').first.locator('input[id^=v-b-]').input_value() == '6501'

    @teste('Indução: últimas novilhas marcadas no topo, na ordem em que foram digitadas')
    def _():
        nav(pg, 'Manejo'); aba(pg, 'Indução')
        pg.get_by_test_id('nova-inducao').click()
        for br in ['3002', '3004', '3001']:
            pg.get_by_test_id('ind-brinco').fill(br); pg.get_by_test_id('ind-brinco').press('Enter')
        assert ultimos(pg) == ['3001', '3004', '3002'], ultimos(pg)
        pg.get_by_role('button', name='Desfazer o lançamento do 3004').click()
        assert ultimos(pg) == ['3001', '3002'], ultimos(pg)
        pg.get_by_role('button', name='Cancelar').click()

    @teste('Protocolo: brinco digitado entra no topo; "todas as vazias" entra em lote, em ordem de brinco')
    def _():
        aba(pg, 'Protocolos')
        pg.get_by_role('button', name='Novo protocolo de IATF').click()
        for br in ['3009', '3005', '3007']:
            pg.locator('#pr-busca').fill(br); pg.locator('#pr-busca').press('Enter')
        topo = [t.strip() for t in pg.get_by_test_id('animais-protocolo').locator('.marca-lin .b').all_inner_texts()]
        assert topo == ['3007', '3005', '3009'], topo
        # salva e faz o manejo no curral: a lista de marcar também mostra o último marcado no topo
        pg.locator('#pr-nome').fill('IATF Ordem'); pg.locator('#pr-data').fill('2026-12-10')
        pg.get_by_role('button', name='Salvar protocolo').click()
        pg.get_by_role('button', name='Fazer').first.click()
        busca = pg.get_by_label('Brinco para marcar')
        for br in ['3009', '3005', '3007']:
            busca.fill(br); busca.press('Enter')
        assert ultimos(pg) == ['3007', '3005', '3009'], ultimos(pg)
        pg.get_by_role('button', name='Desfazer o lançamento do 3005').click()
        assert ultimos(pg) == ['3007', '3009'], ultimos(pg)
        expect(pg.get_by_test_id('contador')).to_contain_text('2 de 3')

    @teste('Toque: quadro "Últimas avaliações" com a vaca avaliada por último no topo')
    def _():
        nav(pg, 'Diagnóstico'); aba(pg, 'Toque')
        pg.get_by_role('button', name='Começar o toque').click()
        busca = pg.get_by_label('Buscar brinco no toque')
        for br, res in [('3010', 'Vazia'), ('3012', 'Vazia'), ('3011', 'Vazia')]:
            busca.fill(br)
            pg.get_by_test_id(f'toque-{br}').get_by_role('button', name=res, exact=True).click()
        assert ultimos(pg) == ['3011', '3012', '3010'], ultimos(pg)
        # mudar de resultado leva a vaca de novo para o topo; tirar pelo quadro desfaz a marca
        pg.get_by_role('button', name='Desfazer o lançamento do 3011').click()
        assert ultimos(pg) == ['3012', '3010'], ultimos(pg)
        pg.get_by_role('button', name='Encerrar toque').click()
        pg.get_by_role('button', name='Encerrar sem gravar 2').click() if pg.get_by_role('button', name='Encerrar sem gravar 2').count() else None

    @teste('Sem erros de JavaScript no caminho todo')
    def _():
        assert not erros, erros

    pg.screenshot(path=os.path.join(SAIDA, 'ordem_final.png'))
    b.close()

print(f'\n{ok} testes do app 11.16 ok' + (f', {len(falhas)} FALHARAM' if falhas else ''))
raise SystemExit(1 if falhas else 0)

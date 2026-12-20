# Congresso para Mulheres: Só Deus basta!

Site de inscrições do evento da **Fraternidade O Caminho**.

- **Data:** 06/03/2027, às 07h (início com credenciamento)
- **Local:** Centro Diocesano de Formação Dom Eliseu Simões Mendes (CDF), Rua Dourados, 331, Jardim Lar Paraná, Campo Mourão – PR
- **Vagas:** 300
- **Ingresso:** R$ 130,00 (Pix)

## Como funciona

- `index.html` é o site, publicado pelo GitHub Pages.
- `apps-script/Codigo.gs` é o script do Google que recebe as inscrições e grava numa planilha do Google.

## Configuração

1. Crie uma planilha no Google Planilhas e abra **Extensões → Apps Script**.
2. Cole o conteúdo de `apps-script/Codigo.gs` e salve.
3. Vá em **Implantar → Nova implantação → App da Web**, com *Executar como: Eu* e *Quem pode acessar: Qualquer pessoa*.
4. Copie o link que termina em `/exec` e cole no `index.html`, na linha:
   `const SCRIPT_URL = 'COLE_AQUI_O_LINK_DO_APPS_SCRIPT';`
5. Ative o GitHub Pages em **Settings → Pages → Branch: main / (root)**.

Se você alterar o `Codigo.gs`, publique de novo em **Implantar → Gerenciar implantações → Editar → Nova versão**. Assim o link continua o mesmo.

# Pet Shop

Loja virtual acadêmica para produtos de pets. O projeto tem um site React, uma API em Node.js e um microserviço de frete em Python.

## Requisitos

- Node.js 18.11 ou superior
- Python 3.10 ou superior
- npm e navegador

## Como usar

Extraia o projeto e abra um terminal PowerShell na pasta que contém `backend-core`, `frontend-web` e `microservice-frete`. Mantenha três terminais abertos.

### Terminal 1 — frete

```powershell
cd .\microservice-frete
py -m venv --clear .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

Se o PowerShell bloquear a ativação, rode `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` e tente ativar o ambiente novamente. O ambiente `.venv` deve ser criado no próprio computador; não reutilize um `.venv` copiado de outro sistema.

### Terminal 2 — backend

Abra outro terminal na pasta principal do projeto:

```powershell
cd .\backend-core
npm install
npm run dev
```

### Terminal 3 — site

Abra mais um terminal na pasta principal:

```powershell
cd .\frontend-web
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`. Deixe os três terminais abertos enquanto usa o site.

## Testar

Com os três processos rodando:

1. Abra o site e entre em **Produtos**.
2. Abra um produto em **Ver detalhes** e adicione-o à sacola.
3. Na sacola, informe nome e CEP, calcule o frete e finalize o pedido.

Os serviços também têm verificações rápidas:

- Backend: `http://localhost:3000/api/health`
- Frete: `http://localhost:8000/api/health`
- Documentação interativa do frete: `http://localhost:8000/docs`

## Como o projeto está organizado

- **Front-end:** React e Vite em `frontend-web`. As rotas do site são `/`, `/produtos`, `/produtos/:id` e `/sacola`.
- **Backend:** Express em `backend-core`, organizado em rotas, controllers, services, repositories e models (MVC e camadas).
- **Microserviço:** FastAPI em `microservice-frete`, que calcula uma estimativa de frete. O backend consulta esse serviço.

Essa separação demonstra o front-end e o back-end separados e o serviço REST em outra linguagem, correspondentes aos itens 2.1 e 2.2 do trabalho.

## Divisão sugerida para a equipe

1. Catálogo e front-end.
2. Backend, pedidos e estoque.
3. Microserviço de frete e integração.

## Limites da versão

Produtos, estoque e pedidos ficam em memória e são reiniciados quando o backend reinicia. O frete é uma simulação; o sistema não processa pagamentos. O deploy em nuvem do item 2.3 ainda precisa ser feito, caso a equipe queira concorrer ao ponto opcional.

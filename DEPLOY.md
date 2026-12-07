# Deploy no Railway

## Pré-requisitos
- Conta no Railway (railway.app)
- Railway CLI instalado: `npm i -g @railway/cli`

## Passo a passo

### 1. Banco de dados PostgreSQL

No dashboard do Railway:
1. Clique em **New Project**
2. Selecione **Provision PostgreSQL**
3. Vá em **Variables** do PostgreSQL e copie `DATABASE_URL`

### 2. Deploy do app

```bash
# Login no Railway
railway login

# Inicializar projeto (dentro da pasta casino-platform)
railway init

# Linkar ao projeto existente
railway link

# Configurar variáveis de ambiente
railway variables set JWT_SECRET="seu_jwt_secret_aqui_min_32_chars"
railway variables set DATABASE_URL="postgresql://..."
railway variables set ADMIN_EMAIL="admin@seucasino.com"
railway variables set ADMIN_PASSWORD="SuaSenhaAdmin123!"
railway variables set PIX_KEY="sua_chave_pix"
railway variables set PIX_KEY_TYPE="CPF"
railway variables set PIX_MERCHANT_NAME="Casino Plat"
railway variables set PIX_MERCHANT_CITY="Sao Paulo"
railway variables set PIX_WEBHOOK_SECRET="webhook_secret_32chars"

# (Opcional) PGSoft
railway variables set PGSOFT_OPERATOR_TOKEN="seu_token"
railway variables set PGSOFT_SECRET_KEY="sua_secret"
railway variables set PGSOFT_API_URL="https://api.pgsoft.com"

# (Opcional) Spribe
railway variables set SPRIBE_OPERATOR_ID="seu_id"
railway variables set SPRIBE_SECRET_KEY="sua_secret"
railway variables set SPRIBE_API_URL="https://api.spribe.io"

# Deploy
railway up
```

### 3. Inicializar banco de dados

Após o primeiro deploy:
```bash
# Rodar migrations
railway run npx prisma db push

# Popular banco com dados iniciais
railway run npm run db:seed
```

### 4. Domínio personalizado

No dashboard do Railway:
1. Vá em **Settings** do serviço
2. Em **Networking** → **Custom Domain**
3. Adicione seu domínio e configure DNS

## Variáveis obrigatórias

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | URL PostgreSQL do Railway |
| `JWT_SECRET` | String aleatória ≥ 32 chars |
| `ADMIN_EMAIL` | Email do admin |
| `ADMIN_PASSWORD` | Senha do admin |
| `PIX_KEY` | Sua chave PIX (CPF/CNPJ/email/telefone) |
| `PIX_MERCHANT_NAME` | Nome que aparece no QR code |
| `PIX_MERCHANT_CITY` | Cidade do beneficiário |
| `PIX_WEBHOOK_SECRET` | Secret para verificar webhooks do gateway |

## Variáveis opcionais (provedoras de jogos)

| Variável | Descrição |
|----------|-----------|
| `PGSOFT_OPERATOR_TOKEN` | Token operador PGSoft |
| `PGSOFT_SECRET_KEY` | Chave secreta PGSoft |
| `PGSOFT_API_URL` | URL da API PGSoft |
| `SPRIBE_OPERATOR_ID` | ID operador Spribe |
| `SPRIBE_SECRET_KEY` | Chave secreta Spribe |
| `SPRIBE_API_URL` | URL da API Spribe |
| `NEXT_PUBLIC_APP_URL` | URL pública do seu site |
| `TELEGRAM_BOT_TOKEN` | Bot Telegram para alertas admin |
| `TELEGRAM_CHAT_ID` | Chat ID para alertas |

> ⚠️ Sem as variáveis das provedoras, os jogos rodam em **modo demo** automaticamente.

## Configuração do webhook PIX

Configure no seu gateway de pagamento a URL:
```
https://seudominio.com/api/webhooks/pix
```

Header obrigatório: `X-Webhook-Signature: HMAC-SHA256(payload, PIX_WEBHOOK_SECRET)`

## Acesso ao admin

Após o seed:
- URL: `https://seudominio.com/admin`
- Email: valor de `ADMIN_EMAIL`
- Senha: valor de `ADMIN_PASSWORD`

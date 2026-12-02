from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator

app = FastAPI(
    title="Pet Amigo - Serviço de Frete",
    description="Microserviço didático que calcula uma estimativa de entrega por CEP e peso.",
    version="1.0.0",
)


class QuoteRequest(BaseModel):
    postal_code: str
    weight_kg: float = Field(gt=0, le=100)

    @field_validator("postal_code")
    @classmethod
    def validate_postal_code(cls, value: str) -> str:
        digits = "".join(character for character in value if character.isdigit())
        if len(digits) != 8:
            raise ValueError("Informe um CEP com 8 dígitos.")
        return digits


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "pet-amigo-shipping"}


@app.post("/api/shipping/quote")
def quote_shipping(request: QuoteRequest):
    # Faixas fictícias por prefixo de CEP; substitua por uma tabela real de regiões
    # ou integração com transportadora antes de usar em produção.
    prefix = int(request.postal_code[:2])
    if prefix <= 29:
        region_factor, estimated_days = 1.0, 3
    elif prefix <= 59:
        region_factor, estimated_days = 1.25, 5
    elif prefix <= 79:
        region_factor, estimated_days = 1.45, 6
    else:
        region_factor, estimated_days = 1.7, 8

    price = round((9.90 + request.weight_kg * 2.25) * region_factor, 2)
    return {
        "postal_code": request.postal_code,
        "weight_kg": request.weight_kg,
        "price": price,
        "estimated_days": estimated_days,
        "service": "Entrega econômica (simulação)",
    }

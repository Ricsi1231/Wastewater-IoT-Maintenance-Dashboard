from fastapi import APIRouter

from app.schemas import GasEstimationRequest, GasEstimationResponse

router = APIRouter(prefix="/api/gas-estimation", tags=["gas estimation"])


@router.post("", response_model=GasEstimationResponse)
def estimate_gas(payload: GasEstimationRequest) -> GasEstimationResponse:
    return GasEstimationResponse(
        sludge_amount=payload.sludge_amount,
        gas_yield_factor=payload.gas_yield_factor,
        estimated_gas=payload.sludge_amount * payload.gas_yield_factor,
    )

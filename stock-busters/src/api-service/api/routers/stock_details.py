# from google.oauth2 import service_account
import pandas as pd
from google.cloud import storage
import pandas as pd
from io import BytesIO
from api.utils.get_gcs_bucket import (get_gcs_data)
from api.utils.detailed_page_funcs import (get_company_profile, get_quant_data, get_stocks_data, user_pref_stock_selection)
import uuid
from fastapi import APIRouter, Header, Request, Body, HTTPException
from fastapi.responses import JSONResponse
import ast



credentials_path = "../secrets/stock-busters-service-account.json"

file_quant_model = 'model_output/combined_quantamental_hybrid_with_factors_and_backtest.csv'
file_company_profile = 'model_output/company_profiles.csv'
file_stocks = 'model_output/ohlcv_raw.parquet'

df_quant_model = get_gcs_data(file_quant_model)
df_company_profile = get_gcs_data(file_company_profile)
df_stocks = get_gcs_data(file_stocks, file_type='parquet')

router = APIRouter()

@router.get("/details/{ticker}")
async def get_chat(ticker: str):
    company_profile = get_company_profile(ticker, df_company_profile)
    stocks_data = get_stocks_data(ticker, df_stocks)
    quant_model = get_quant_data(ticker, df_quant_model)
    return {
            'company_profile': company_profile,
            'stocks_data': stocks_data,
            'quant_model': quant_model
            }


@router.get("/report")
async def get_recommended_stocks(user_pref: str):
    user_prefs_dict = ast.literal_eval(user_pref)
    short_listed = user_pref_stock_selection(df_quant_model, user_prefs_dict)
    return {'stocks': short_listed}

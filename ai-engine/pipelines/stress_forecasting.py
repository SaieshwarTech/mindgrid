"""MindGrid short-horizon stress forecasting placeholder."""

def forecast(series: list[float]) -> dict:
    if not series:
        return {"next": 0.5, "trend": "unknown"}
    delta = series[-1] - series[0]
    trend = "rising" if delta > 0 else "falling" if delta < 0 else "flat"
    return {"next": round(series[-1] + (delta / max(1, len(series))), 3), "trend": trend}

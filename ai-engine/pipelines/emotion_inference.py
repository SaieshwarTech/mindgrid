"""MindGrid emotion inference placeholder."""

def score_emotion_signals(features: dict) -> dict:
    """Return deterministic placeholder scores for integration testing."""
    baseline = float(features.get("baseline", 0.5))
    stress = min(1.0, max(0.0, baseline + 0.1))
    return {
        "stress_score": round(stress, 3),
        "confidence": 0.72,
        "label": "elevated" if stress > 0.6 else "stable"
    }

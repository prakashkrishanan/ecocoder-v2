# EcoCoder Metrics Calculation Methodology

This document explains how EcoCoder calculates the performance and efficiency metrics displayed in the application.

## 1. Core Efficiency Metrics

### Green Score
The Green Score is a holistic measure of the code's eco-efficiency, calculated using a weighted formula:
**Formula:** `Green Score = 100 - (W₁*T + W₂*M + W₃*C + W₄*E)`

*   **T (Execution Time Factor):** Normalized factor based on Big O complexity (O(1)=0.1, O(n)=0.4, O(n²)=0.7, O(n³)=0.95).
*   **M (Memory Usage Factor):** Normalized memory usage based on line count and optimization state (Baseline: 30KB, Max: 100KB).
*   **C (CPU Usage Factor):** Calculated from detected code smells (0.1 per smell) and presence of loops (adds 0.2).
*   **E (Energy Factor):** Derived from `(M * 0.5) + (T * 0.3) + (C * 0.2)`.

**Weights (W):**
*   W₁ (Time): 0.30
*   W₂ (Memory): 0.35 (Highest priority for eco-efficiency)
*   W₃ (CPU): 0.20
*   W₄ (Energy): 0.15

### Memory Usage
Estimated based on the volume of instructions and data structures implied by the code.
`Memory (KB) = Line Count * 1.5 * (Optimization Factor)`
*   Optimization Factor is `0.7` for optimized code and `1.0` for original code.

---

## 2. Statistical Reliability Metrics

These metrics are modeled based on the accuracy of the rule-based and AI-enhanced detection systems.

### Precision
Measures the accuracy of the optimization suggestions (the ratio of correct optimizations to total suggested).
*   **Base:** 85%
*   **Optimized Bonus:** +10% (reflecting the higher confidence of validated AI enhancements).

### Recall
Measures the coverage of detected issues (the ratio of detected code smells to total actual smells).
*   **Base:** 82%
*   **Optimized Bonus:** +12% (reflecting AI's ability to find patterns that regex-based analysis misses).

### F1 Score
The harmonic mean of Precision and Recall, providing a balanced measure of the system's performance.
*   **Formula:** `2 * (Precision * Recall) / (Precision + Recall)`
*   **Estimated value:** ~83% (base) to ~94% (optimized).

---

## 3. Complexity Analysis
The system uses static analysis to determine Big-O complexity:
*   **O(n³):** Detected when nested loops are 2 or more levels deep.
*   **O(n²):** Detected with single-level nested loops or multiple sequential loops.
*   **O(n):** Detected with single loops.
*   **O(1):** Constant time for simple sequential logic.

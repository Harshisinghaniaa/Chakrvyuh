
- **Project Title**: AI Model Flagging for Suspicious Transactions Using Historical Data and Behaviour Profiling

## Problem Statement

Financial crime is becoming increasingly sophisticated, posing significant challenges to traditional detection methods. Existing fraud systems, often static and rule-based, are unable to effectively identify evolving threats. Furthermore, current manual reporting and alert systems are vulnerable to security breaches and are often too slow to prevent financial losses effectively.

## Proposed Solution & Innovation

- **Behaviour-first Detection**: The AI model learns and adapts to user behaviour patterns, identifying deviations that indicate suspicious activity.
- **Graph-based Mule Account Detection**: Utilizes graph analysis to identify intricate connections and patterns, effectively detecting mule accounts and fraud rings that are difficult to pinpoint with traditional methods.
- **Complaint-driven AI Memory**: The AI model continuously learns from received complaints and feedback, enhancing its accuracy and reducing false positives over time.
- **Explainable AI (XAI)**: Provides clear, human-understandable reasons for flagging transactions as suspicious, enabling faster investigations and audit trails.
- **Quantum-Secured Alert System**: This innovative system replaces traditional third-party SMS services like Twilio with a prototype simulation of quantum teleportation-based alerts.
  - **Tamper-proof, Hack-proof, and Eavesdrop-resistant**: Leverages principles of quantum mechanics to ensure unprecedented security for alerts.
  - **Replaces Dependency on Third-party Services**: Eliminates the security risks and costs associated with external messaging providers.
  - **Ultra-Secure Communication**: Ensures secure inter-department (bank ↔ police ↔ regulators) and intra-department (internal fraud teams) communication.

## Architecture

Our architecture is designed as an example replica of the NPCI service flow, ensuring a robust and scalable solution.

- **Payment Simulation Service (Python)**: Generates realistic payment requests to test the fraud detection system.
- **Payment Success/Failure Handler (Express.js)**: Manages responses from payment requests, processing success or failure statuses.
- **Python Model (AI/ML)**: The core AI/ML component responsible for verifying transactions and flagging suspicious activities.
- **Quantum-Secured Messaging Layer**: Provides secure inter-department and intra-department communication, replacing traditional 3rd party SMS systems.

## Workflow of Project

1. **Payment Initiation**: A payment is initiated using the Python Payment Simulation Service.
2. **Response Handling**: The Express.js backend receives the success/failure response and processes it.
3. **AI Model Processing**: The processed response is then passed to our AI model for analysis.
4. **Suspicion Scoring & Flagging**: The model assigns a Suspicion Score (ranging from 0 to 100) and flags anomalies based on its analysis.
5. **Quantum-Secured Alerting**: If a transaction is flagged, alerts are instantly sent through our Quantum-Secured Alert System, replacing traditional SMS alerts.
6. **Instant Notification**: Alerts instantly reach relevant stakeholders, including banks, police, and regulatory bodies, via secure quantum teleportation channels.

## Technology Stack

- **Backend**: Express.js (for the payment handler)
- **Python Services**: Payment simulator, Fraud detection AI model
- **Quantum Messaging Layer**: Prototype simulation of quantum teleportation alert system
- **Datasets**: Synthetic UPI transactions (+ entries with location, timestamp, date frequency, phone, UPI IDs, mule links)
- **Libraries**: ML anomaly detection, graph analysis, reinforcement learning

## Implementation Feasibility

- **Synthetic Data Compatibility**: Works effectively with synthetic data initially, mitigating privacy concerns during development and testing.
- **Scalability**: Designed to scale easily for large-scale deployments within NPCI and other banking systems.
- **Reduced False Positives**: Complaint-based learning mechanisms actively reduce false positives, improving the efficiency of fraud detection.
- **Real-time, Unhackable Notifications**: Quantum-secured alerts ensure that critical notifications are delivered in real-time and are immune to hacking attempts.

## Impact & Benefits

- **Faster Investigations**: AI-generated fraud reports provide detailed insights, significantly accelerating investigation processes.
- **Fraud Ring Detection**: Graph-based tracing capabilities enable the detection of complex fraud rings.
- **Reduced False Positives**: Continuous learning and explainable AI features contribute to a substantial reduction in false positives.
- **Enhanced Compliance**: Strengthens compliance with RBI and NPCI anti-fraud regulations.
- **Future-proof Secure Communication**: The quantum teleportation-based alert system replaces vulnerable SMS/email alerts, providing a secure and future-proof communication infrastructure.


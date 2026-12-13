# Hardware and Embedded Systems — Portfolio Evidence

This profile summarizes hardware-related university work for portfolio updates and coding-agent context. Use the evidence and attribution boundaries below; these projects are coursework, not professional employment.

## Portfolio positioning

> Beyond web software, I’ve worked at the hardware/software boundary: integrating ESP32 with sensors and RFID, connecting camera hardware, and linking device events to software-triggered alerts. I’ve also explored analog circuit design with light sensing and RC timing.

## Evidence-backed skills

- Embedded programming and peripheral communication with ESP32.
- RFID-based student authentication and sensor integration.
- ESP32-CAM hardware connections and device-to-software communication.
- Software-triggered LED alerts through HTTP POST requests.
- Analog circuit design and simulation using an LDR, RC timing network, C828 transistor, and LED.
- Systems thinking across sensing, processing, communication, and physical response.

## Project evidence

### Smart Exam Monitoring System — CSE461, team project

The team combined ESP32/ESP32-CAM, a microphone, RFID, and a computer-based YOLOv3 workflow for exam-hall monitoring. The report lists Jahidul's responsibilities as:

- Programming the ESP32 for sensor communication.
- Designing hardware connections for the ESP32-CAM.
- Configuring RFID for student authentication.
- Implementing HTTP POST requests and LED control.

The report assigns YOLOv3, Python, and OpenCV development to another team member. Do not attribute that computer-vision implementation to Jahidul.

### Automatic Street Light — CSE350

The report describes an LDR-controlled LED circuit using an RC delay and a C828 transistor, with Proteus simulation and approximate delays of 1.5 seconds and 3.35 seconds for two resistor values. Present this as circuit design/simulation; the report contains placeholders for circuit and setup images, so do not claim a verified deployed or fabricated prototype.

### Smart Hostel Room Safety and Energy Management — CSE360

The surviving source is the project proposal; the final report was lost. The proposal describes a microcontroller-based system involving occupancy, light, gas/smoke, and rain sensing, plus RFID access, servo control, Bluetooth, and GSM alerts. Present this as a project proposal and system-design effort, but do not claim implementation details that the proposal cannot verify. It inconsistently names Arduino Mega and Arduino Uno, so avoid claiming a specific controller.

## Attribution and accuracy rules

- Describe the exam-monitoring system as a team project and state Jahidul's specific embedded responsibilities rather than claiming sole authorship.
- Do not attribute YOLO/Python/OpenCV work to Jahidul.
- Distinguish the CSE350 circuit design/simulation from a verified physical build.
- For CSE360, note that the surviving source is the proposal and the final report is unavailable; do not infer implementation details beyond that evidence.
- Avoid implying professional embedded-systems experience or production deployment.

## Source reports

The original documents are local-only source files and are intentionally not versioned:

- `Project_Report_G5.docx` — CSE461 Smart Exam Monitoring System report and contribution table.
- `CSE350 Project.docx` — Automatic Street Light report.
- `360 Project Proposal.docx` — surviving proposal for the CSE360 Smart Hostel Room Safety and Energy Management project; final report unavailable.

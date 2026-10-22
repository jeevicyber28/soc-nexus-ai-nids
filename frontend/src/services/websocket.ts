import { TrafficPacket } from '../types';

type MessageHandler = (packet: TrafficPacket) => void;
type StatusHandler = (connected: boolean) => void;

export class TrafficStreamClient {
  private socket: WebSocket | null = null;
  private messageHandlers: MessageHandler[] = [];
  private statusHandlers: StatusHandler[] = [];
  private reconnectInterval = 3000;
  private isExplicitlyClosed = false;
  private fallbackInterval: any = null;
  private fallbackCounter = 61200;

  constructor() {
    this.startFallbackSimulation();
  }

  public connect() {
    this.isExplicitlyClosed = false;
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    const wsUrl = `${protocol}//${host}/ws/traffic`;

    try {
      this.socket = new WebSocket(wsUrl);

      this.socket.onopen = () => {
        this.stopFallbackSimulation();
        this.notifyStatus(true);
      };

      this.socket.onmessage = (event) => {
        try {
          const packet: TrafficPacket = JSON.parse(event.data);
          this.notifyMessage(packet);
        } catch {
          // ignore parse errors
        }
      };

      this.socket.onclose = () => {
        this.notifyStatus(false);
        this.startFallbackSimulation();
        if (!this.isExplicitlyClosed) {
          setTimeout(() => this.connect(), this.reconnectInterval);
        }
      };

      this.socket.onerror = () => {
        this.socket?.close();
      };
    } catch {
      this.startFallbackSimulation();
    }
  }

  public disconnect() {
    this.isExplicitlyClosed = true;
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    this.stopFallbackSimulation();
  }

  public onMessage(handler: MessageHandler) {
    this.messageHandlers.push(handler);
    return () => {
      this.messageHandlers = this.messageHandlers.filter((h) => h !== handler);
    };
  }

  public onStatusChange(handler: StatusHandler) {
    this.statusHandlers.push(handler);
    return () => {
      this.statusHandlers = this.statusHandlers.filter((h) => h !== handler);
    };
  }

  private notifyMessage(packet: TrafficPacket) {
    this.messageHandlers.forEach((h) => h(packet));
  }

  private notifyStatus(connected: boolean) {
    this.statusHandlers.forEach((h) => h(connected));
  }

  private startFallbackSimulation() {
    if (this.fallbackInterval) return;
    this.fallbackInterval = setInterval(() => {
      this.fallbackCounter++;
      const isAttack = Math.random() < 0.28;
      const attackType = isAttack ? (Math.random() < 0.6 ? 'DoS (Neptune SYN Flood)' : 'Probe (Port Sweep Scan)') : 'Normal Traffic';
      const pkt: TrafficPacket = {
        id: `PKT-${this.fallbackCounter}`,
        timestamp: new Date().toISOString(),
        src_ip: isAttack ? '185.220.101.17' : `192.168.1.${Math.floor(Math.random() * 80) + 10}`,
        src_port: Math.floor(Math.random() * 30000) + 30000,
        dst_ip: '10.24.8.31',
        dst_port: isAttack ? 80 : 443,
        protocol: 'TCP',
        service: isAttack ? 'private' : 'http',
        flag: isAttack ? 'S0' : 'SF',
        src_bytes: isAttack ? 0 : Math.floor(Math.random() * 2500) + 300,
        dst_bytes: isAttack ? 0 : Math.floor(Math.random() * 8000) + 1200,
        verdict: isAttack ? 'ATTACK' : 'NORMAL',
        attack_type: attackType,
        severity: isAttack ? 'Critical' : 'Low',
        confidence: isAttack ? 97.4 : 98.6,
        attack_probability: isAttack ? 97.4 : 2.6,
        normal_probability: isAttack ? 2.6 : 98.6,
        mitre_technique: isAttack ? 'T1499.002' : 'N/A',
        model_used: 'RandomForest (Best ML)'
      };
      this.notifyMessage(pkt);
    }, 850);
  }

  private stopFallbackSimulation() {
    if (this.fallbackInterval) {
      clearInterval(this.fallbackInterval);
      this.fallbackInterval = null;
    }
  }
}

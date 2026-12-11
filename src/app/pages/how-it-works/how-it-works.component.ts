import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { signal, computed } from '@angular/core';

@Component({
  selector: 'wave-how-it-works-page',
  standalone: true,
  imports: [RouterLink, RevealDirective],
  templateUrl: './how-it-works.component.html'
})
export class HowItWorksPageComponent {
readonly methods = [{value: "wifi", label: "Same Wi-Fi", icon: "#i-wifi"}, {value: "hotspot", label: "Mobile Hotspot", icon: "#i-hotspot"}, {value: "bluetooth", label: "Bluetooth (where supported)", icon: "#i-bluetooth"}] as const;
readonly method = signal<'wifi' | 'hotspot' | 'bluetooth'>('wifi');
readonly role = signal<'host' | 'receiver'>('host');
readonly flowTitle = computed(() => {
  const methodName = { wifi: 'Same Wi-Fi', hotspot: 'Mobile Hotspot', bluetooth: 'Bluetooth' }[this.method()];
  return `${methodName} · ${this.role() === 'host' ? 'Host' : 'Receiver'}`;
});
readonly flowDescription = computed(() => {
  const setup = {
    wifi: 'Use the same local Wi-Fi network',
    hotspot: 'Connect through the host’s mobile hotspot',
    bluetooth: 'Check device-supported Bluetooth connectivity'
  }[this.method()];
  return this.role() === 'host'
    ? `${setup}, create a room, select an audio source, and share the room code or QR with listeners.`
    : `${setup}, scan the host’s QR or enter a room code, complete any required host approval, then begin listening.`;
});
}

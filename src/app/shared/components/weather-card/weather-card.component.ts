import { Component, input } from '@angular/core';
import { CurrentWeather } from '../../../models/weather.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden group">
      <!-- Glow effect -->
      <div class="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-sky-500/10 blur-3xl group-hover:bg-sky-500/20 transition-all duration-500"></div>

      <!-- Main Info -->
      <div>
        <div class="flex justify-between items-start">
          <div>
            <h2 class="text-2xl md:text-3xl font-bold tracking-tight text-white mb-1">
              {{ weather().cityName }}
            </h2>
            <p class="text-sm font-medium text-slate-400 capitalize">
              {{ weather().description }}
            </p>
          </div>
          <div class="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-white/5 rounded-2xl border border-white/5 shadow-inner">
            <img 
              [src]="'https://openweathermap.org/img/wn/' + weather().icon + '@2x.png'" 
              [alt]="weather().condition"
              class="w-16 h-16 object-contain"
              onerror="this.src='public/favicon.ico'"
            />
          </div>
        </div>

        <div class="my-6 md:my-8 flex items-baseline">
          <span class="text-6xl md:text-7xl font-extrabold tracking-tighter text-white">
            {{ weather().temp }}
          </span>
          <span class="text-3xl md:text-4xl font-light text-sky-400 ml-1">&deg;C</span>
        </div>
      </div>

      <!-- Weather Stats Grid -->
      <div class="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
        <!-- Feels Like -->
        <div class="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="p-2 bg-sky-500/10 text-sky-400 rounded-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <span class="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">Feels Like</span>
            <span class="text-base font-bold text-white">{{ weather().feelsLike }}&deg;C</span>
          </div>
        </div>

        <!-- Humidity -->
        <div class="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="p-2 bg-teal-500/10 text-teal-400 rounded-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          </div>
          <div>
            <span class="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">Humidity</span>
            <span class="text-base font-bold text-white">{{ weather().humidity }}%</span>
          </div>
        </div>

        <!-- Wind Speed -->
        <div class="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707" />
            </svg>
          </div>
          <div>
            <span class="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">Wind Speed</span>
            <span class="text-base font-bold text-white">{{ weather().windSpeed }} km/h</span>
          </div>
        </div>

        <!-- Pressure -->
        <div class="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="p-2 bg-purple-500/10 text-purple-400 rounded-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <span class="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">Pressure</span>
            <span class="text-base font-bold text-white">{{ weather().pressure }} hPa</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class WeatherCardComponent {
  // Signal-based inputs (Angular 19)
  weather = input.required<CurrentWeather>();
}

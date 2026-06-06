import { Component, input } from '@angular/core';
import { WeatherAnalytics } from '../../../models/weather.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden group">
      <!-- Glow effect -->
      <div class="absolute -left-20 -bottom-20 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl group-hover:bg-violet-500/20 transition-all duration-500"></div>
      
      <div>
        <h3 class="text-lg font-bold text-white tracking-wide mb-1 flex items-center space-x-2">
          <svg class="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span>Weather Analytics</span>
        </h3>
        <p class="text-xs text-slate-400 font-medium mb-6">
          Forecast metrics for the coming days
        </p>

        <!-- Big Metric: 4-Day Average -->
        <div class="mb-6 p-4 bg-white/5 rounded-2xl border border-white/5 relative overflow-hidden">
          <div class="flex justify-between items-center relative z-10">
            <div>
              <span class="block text-[11px] font-semibold tracking-wider text-slate-500 uppercase">4-Day Average</span>
              <span class="text-3xl md:text-4xl font-extrabold text-white">
                {{ analytics().avgTemp }}&deg;C
              </span>
            </div>
            <div class="text-sky-400 font-light text-sm bg-sky-400/10 px-3 py-1.5 rounded-xl border border-sky-400/15">
              Next 4 Days
            </div>
          </div>
          <div class="absolute -right-6 -bottom-6 w-20 h-20 bg-sky-500/5 rounded-full blur-xl"></div>
        </div>
      </div>

      <!-- High / Low stats -->
      <div class="space-y-3 pt-4 border-t border-white/10">
        <!-- Highest Temperature -->
        <div class="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="flex items-center space-x-3">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-md shadow-rose-500/50"></span>
            <span class="text-xs font-bold text-slate-400">7-Day Highest</span>
          </div>
          <span class="text-base font-extrabold text-white">
            {{ analytics().highestTemp }}&deg;C
          </span>
        </div>

        <!-- Lowest Temperature -->
        <div class="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
          <div class="flex items-center space-x-3">
            <span class="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-md shadow-cyan-500/50"></span>
            <span class="text-xs font-bold text-slate-400">7-Day Lowest</span>
          </div>
          <span class="text-base font-extrabold text-white">
            {{ analytics().lowestTemp }}&deg;C
          </span>
        </div>
      </div>
    </div>
  `
})
export class AnalyticsCardComponent {
  analytics = input.required<WeatherAnalytics>();
}

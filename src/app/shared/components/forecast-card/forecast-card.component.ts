import { Component, input } from '@angular/core';
import { ForecastDay } from '../../../models/weather.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forecast-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel glass-panel-hover p-4 flex flex-col items-center justify-between text-center min-w-[110px] md:min-w-[120px] flex-1 relative overflow-hidden group">
      <!-- Top highlight glow -->
      <div class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <!-- Day & Date -->
      <div>
        <p class="text-sm font-bold text-white tracking-wide">
          {{ isToday() ? 'Today' : forecast().dayName.slice(0, 3) }}
        </p>
        <p class="text-[11px] text-slate-500 font-medium mt-0.5">
          {{ forecast().date }}
        </p>
      </div>

      <!-- Weather Icon -->
      <div class="my-3 p-1 bg-white/5 rounded-xl border border-white/5 group-hover:scale-110 transition-transform duration-300">
        <img 
          [src]="'https://openweathermap.org/img/wn/' + forecast().icon + '@2x.png'" 
          [alt]="forecast().condition"
          class="w-12 h-12 object-contain"
          onerror="this.src='public/favicon.ico'"
        />
      </div>

      <!-- Condition text -->
      <p class="text-[11px] font-semibold text-slate-400 mb-2 truncate max-w-full">
        {{ forecast().condition }}
      </p>

      <!-- Temps (Min/Max) -->
      <div class="flex items-center space-x-2 border-t border-white/5 pt-2 w-full justify-center">
        <span class="text-sm font-extrabold text-white">
          {{ forecast().tempMax }}&deg;
        </span>
        <span class="text-xs font-medium text-slate-500">
          {{ forecast().tempMin }}&deg;
        </span>
      </div>
    </div>
  `
})
export class ForecastCardComponent {
  forecast = input.required<ForecastDay>();

  isToday(): boolean {
    const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return this.forecast().dayName === todayStr;
  }
}

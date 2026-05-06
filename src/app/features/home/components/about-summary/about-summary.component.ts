import { ChangeDetectionStrategy, Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-about-summary',
  imports: [
    RouterLink
  ],
  templateUrl: './about-summary.component.html',
  styleUrl: './about-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSummaryComponent {}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXTERNAL_LINKS } from '../../../../shared/constants/external-links';
import { I18nService } from '../../../../shared/i18n/i18n.service';
import { LangSwitchComponent } from '../../../../shared/i18n/lang-switch.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LangSwitchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected readonly m = inject(I18nService).m;
  readonly logoSrc = 'logo.svg';
  readonly linkedinUrl = EXTERNAL_LINKS.linkedin;
  readonly editorUrl = EXTERNAL_LINKS.editor;
  readonly facebookUrl = 'https://facebook.com/motify.video/';
  readonly tiktokUrl = 'https://www.tiktok.com/@motify855';
  readonly year = new Date().getFullYear();
}

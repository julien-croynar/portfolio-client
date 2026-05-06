import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';
import {ContactLoadingComponent} from '../../components/contact-loading/contact-loading.component';
import {environment} from '../../../../../environments/environment';
import {ContactService} from '@core/services';
import {AvailableBadgeComponent} from '@shared/components';

@Component({
  selector: 'app-contact-page',
  imports: [
    ContactLoadingComponent,
    AvailableBadgeComponent
  ],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent {
  contactService = inject(ContactService);

  isSending = signal<"sending" | "success" | "failed">("sending");
  isFormSubmitted  = signal<boolean>(false);

  public onSubmit(e: Event) {
    e.preventDefault();
    this.isSending.set("sending");
    this.isFormSubmitted.set(true);
    emailjs.sendForm(
      environment.emailjs.serviceId,
      environment.emailjs.templateId,
      e.target as HTMLFormElement,
      environment.emailjs.publicKey)
      .then((result: EmailJSResponseStatus) => {
        (e.target as HTMLFormElement).reset();
        this.isSending.set("success");
      }, (error) => {
        console.log('FAILED...', error.text);
        this.isSending.set("failed");
      });
  }

}

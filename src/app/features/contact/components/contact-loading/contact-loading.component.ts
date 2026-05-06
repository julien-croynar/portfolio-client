import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
@Component({
  selector: 'app-contact-loading',
  imports: [],
  templateUrl: './contact-loading.component.html',
  styleUrl: './contact-loading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactLoadingComponent {
  sendingState = input.required<"sending" | "success" | "failed">();
  closeFormSubmit = output<boolean>();

  close(){
    console.log("close");
    this.closeFormSubmit.emit(false);
  }
}

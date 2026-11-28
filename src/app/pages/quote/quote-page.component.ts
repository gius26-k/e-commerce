import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { QuoteApiService } from '../../core/services/quote-api.service';
import { VehicleContextService } from '../../core/services/vehicle-context.service';

type QuoteForm = {
  plate: FormControl<string>;
  vin: FormControl<string>;
  partDescription: FormControl<string>;
  condition: FormControl<string>;
  name: FormControl<string>;
  phone: FormControl<string>;
  attachment: FormControl<File | null>;
  consent: FormControl<boolean>;
};

const vehicleIdentifierValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const plate = control.get('plate')?.value?.trim();
  const vin = control.get('vin')?.value?.trim();
  return plate || vin ? null : { vehicleIdentifierRequired: true };
};

const allowedAttachmentTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const maximumAttachmentSize = 5 * 1024 * 1024;

@Component({
  selector: 'app-quote-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './quote-page.component.html',
})
export class QuotePageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly quoteApi = inject(QuoteApiService);
  private readonly vehicleContext = inject(VehicleContextService);

  readonly form = new FormGroup<QuoteForm>(
    {
      plate: new FormControl('', {
        nonNullable: true,
        validators: [Validators.pattern(/^(?:[A-Z]{2}[0-9]{3}[A-Z]{2})?$/)],
      }),
      vin: new FormControl('', {
        nonNullable: true,
        validators: [Validators.pattern(/^(?:[A-HJ-NPR-Z0-9]{17})?$/)],
      }),
      partDescription: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      condition: new FormControl('Indifferente', { nonNullable: true }),
      name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      phone: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          Validators.pattern(/^\+?(?=(?:\D*\d){8,})[\d\s().-]{8,20}$/),
        ],
      }),
      attachment: new FormControl<File | null>(null),
      consent: new FormControl(false, {
        nonNullable: true,
        validators: [Validators.requiredTrue],
      }),
    },
    { validators: [vehicleIdentifierValidator] },
  );

  selectedFileName = '';
  fileError = '';
  submitting = false;
  successMessage = '';
  submitError = '';

  formatPlate(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.toLocaleUpperCase('it');
    input.value = value;
    this.form.controls.plate.setValue(value);
  }

  formatVin(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.toLocaleUpperCase('it');
    input.value = value;
    this.form.controls.vin.setValue(value);
  }

  selectAttachment(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.fileError = '';
    this.form.controls.attachment.setValue(null);
    this.selectedFileName = '';

    if (!file) {
      return;
    }

    if (!allowedAttachmentTypes.includes(file.type)) {
      this.fileError = 'Carica un’immagine JPG, PNG, WEBP oppure un PDF.';
      input.value = '';
      return;
    }

    if (file.size > maximumAttachmentSize) {
      this.fileError = 'Il file supera il limite massimo di 5 MB.';
      input.value = '';
      return;
    }

    this.form.controls.attachment.setValue(file);
    this.selectedFileName = file.name;
  }

  submit(): void {
    this.form.markAllAsTouched();
    this.successMessage = '';
    this.submitError = '';
    if (this.form.invalid || this.submitting) {
      return;
    }

    const value = this.form.getRawValue();
    this.vehicleContext.setVehicle({
      plate: value.plate || undefined,
      vin: value.vin || undefined,
    });

    this.submitting = true;
    this.quoteApi
      .submitQuote(value)
      .subscribe({
        next: () => {
          this.successMessage = 'Richiesta inviata! Ti ricontatteremo al più presto.';
          this.form.reset({ condition: 'Indifferente', consent: false });
          this.selectedFileName = '';
          this.submitting = false;
        },
        error: (error: unknown) => {
          console.error('Invio preventivo non riuscito.', error);
          this.submitError =
            'Non è stato possibile inviare la richiesta. Riprova o contattaci direttamente.';
          this.submitting = false;
        },
      });
  }

  constructor() {
    const requestedPart = this.route.snapshot.queryParamMap.get('ricambio');
    if (requestedPart) {
      this.form.controls.partDescription.setValue(requestedPart);
    }
  }
}

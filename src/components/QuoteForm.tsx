/**
 * Tarjouspyyntö (src/forms.ts → quoteForm). Delivery comes from the build's transport: the demo
 * sends nothing ("Demoversio – viestiä ei lähetetty."), production posts to Apps Script with
 * invisible Turnstile. Phone and e-mail are always offered as the alternative.
 */
import type { FormValues } from '../core/forms/types'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { customerOptions, quoteForm, serviceOptions } from '../forms'

const inputClass =
  'mt-2 block min-h-12 w-full rounded-[0.35rem_0.35rem_0.35rem_1rem] border-2 border-line bg-white px-4 py-3 text-ink placeholder:text-steel/75 hover:border-steel/50 focus:border-indigo focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-facade aria-[invalid=true]:border-error'
const errorClass = 'mt-2 text-sm font-semibold text-error'

function Label({ form, name, children, optional }: { form: FormController; name: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={form.ids[name]} className="font-semibold text-indigo">
      {children}
      {optional ? <span className="font-normal text-steel"> (vapaaehtoinen)</span> : <span aria-hidden="true" className="text-error"> *</span>}
    </label>
  )
}

export function QuoteForm({ initialValues }: { initialValues?: Partial<FormValues> }) {
  const form = useForm(quoteForm, { initialValues })

  return (
    <form {...form.formProps} className="grid gap-7">
      <ErrorSummary
        form={form}
        className="border-l-4 border-error bg-[#fbeef2] p-5 text-[#7d0d2c] focus:outline-none [&_a]:underline [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&>p]:font-semibold"
      />
      <p className="text-sm text-steel">Tähdellä (*) merkityt kentät ovat pakollisia.</p>

      <fieldset aria-describedby={form.errors.customer ? `${form.ids.customer}-error` : undefined}>
        <legend className="font-semibold text-indigo">
          Kuka olet?<span aria-hidden="true" className="text-error"> *</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {customerOptions.map((o) => {
            const props = form.option('customer', o.value)
            return (
              <label
                key={o.value}
                className={`flex min-h-12 items-center gap-3 rounded-[0.35rem_0.35rem_0.35rem_1rem] border-2 px-4 py-2.5 font-semibold transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-facade ${
                  props.checked ? 'border-indigo bg-indigo text-white' : 'border-line bg-white text-indigo hover:border-steel/50'
                }`}
              >
                <input {...props} className="size-4 flex-none accent-white" />
                {o.label}
              </label>
            )
          })}
        </div>
        <FieldError form={form} name="customer" className={errorClass} />
      </fieldset>

      <div>
        <Label form={form} name="service">
          Mitä tarjous koskee?
        </Label>
        <select {...form.input('service')} className={`${inputClass} cursor-pointer`}>
          <option value="">Valitse palvelu</option>
          {serviceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <FieldError form={form} name="service" className={errorClass} />
      </div>

      <div>
        <Label form={form} name="message">
          Kerro hankkeesta
        </Label>
        <textarea
          {...form.input('message')}
          rows={5}
          className={inputClass}
          placeholder="Esim. kerrostalon vesijohtosaneeraus, 24 asuntoa. Suunnitelmat lähetän sähköpostilla."
        />
        <FieldError form={form} name="message" className={errorClass} />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <Label form={form} name="location" optional>
            Kohteen paikkakunta
          </Label>
          <input {...form.input('location')} className={inputClass} placeholder="Esim. Joensuu" />
          <FieldError form={form} name="location" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="schedule" optional>
            Toivottu aikataulu
          </Label>
          <input {...form.input('schedule')} className={inputClass} placeholder="Esim. kevät 2027" />
          <FieldError form={form} name="schedule" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="name">
            Nimi
          </Label>
          <input {...form.input('name')} className={inputClass} />
          <FieldError form={form} name="name" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="company" optional>
            Yritys tai taloyhtiö
          </Label>
          <input {...form.input('company')} className={inputClass} />
          <FieldError form={form} name="company" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="email">
            Sähköposti
          </Label>
          <input {...form.input('email')} inputMode="email" className={inputClass} />
          <FieldError form={form} name="email" className={errorClass} />
        </div>
        <div>
          <Label form={form} name="phone" optional>
            Puhelinnumero
          </Label>
          <input {...form.input('phone')} inputMode="tel" className={inputClass} />
          <FieldError form={form} name="phone" className={errorClass} />
        </div>
      </div>

      <Honeypot form={form} />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button {...form.submitProps} className="btn btn-primary disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä tarjouspyyntö'}
        </button>
        <p className="text-sm text-steel">
          Tai soita: <PhoneLink phone={site.business.phone} location="form" className="link nowrap" />
        </p>
      </div>
      <FormStatusMessage
        form={form}
        className="font-semibold text-indigo focus:outline-none data-[form-status=demo]:border-l-4 data-[form-status=demo]:border-indigo data-[form-status=demo]:bg-mist data-[form-status=demo]:p-4 data-[form-status=error]:border-l-4 data-[form-status=error]:border-error data-[form-status=error]:bg-[#fbeef2] data-[form-status=error]:p-4 data-[form-status=error]:text-[#7d0d2c]"
      />
      <p className="border-t border-line pt-5 text-sm text-steel">
        Suunnitelmat ja liitteet voit lähettää sähköpostilla: <EmailLink email={site.business.email} location="form_attachments" className="link break-words" />.
        Jos lomakkeen lähetys ei onnistu, soita <PhoneLink phone={site.business.phone} location="form_error_hint" className="link nowrap" />.
      </p>
    </form>
  )
}

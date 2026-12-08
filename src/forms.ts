/**
 * PROJECT FORM REGISTRY – LVI Jomutek has one form: the quote request (tarjouspyyntö) on the
 * contact page. Customers range from builders and housing companies to homeowners, so the form asks
 * who the customer is and what the project is, and keeps the rest short. E-mail is required (B2B
 * quotes are answered in writing); phone is optional. apps-script/Site.js mirrors it.
 */
import type { FormSpec } from './core/forms/types'

export const customerOptions = [
  { value: 'rakennusliike', label: 'Rakennusliike tai pääurakoitsija' },
  { value: 'taloyhtio', label: 'Taloyhtiö tai isännöitsijä' },
  { value: 'yritys', label: 'Yritys tai julkinen tilaaja' },
  { value: 'koti', label: 'Omakotitalo tai mökki' },
] as const

export const serviceOptions = [
  { value: 'putkiurakointi', label: 'Putkiurakointi tai putkiremontti' },
  { value: 'ilmanvaihto', label: 'Ilmanvaihtourakointi' },
  { value: 'kvr', label: 'KVR-urakka (suunnittelu ja toteutus)' },
  { value: 'ilmalampopumppu', label: 'Ilmalämpöpumppu' },
  { value: 'huolto', label: 'Huolto tai huoltosopimus' },
  { value: 'peltityot', label: 'Peltityöt (Joen Peltipaja)' },
  { value: 'muu', label: 'Muu tai en ole varma' },
] as const

export const quoteForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'customer', label: 'Kuka olet?', type: 'radio', required: true, options: customerOptions },
    { name: 'service', label: 'Mitä tarjous koskee?', type: 'select', required: true, options: serviceOptions },
    { name: 'message', label: 'Kerro hankkeesta', type: 'textarea', required: true, minLength: 10, maxLength: 3000 },
    { name: 'location', label: 'Kohteen paikkakunta', type: 'text', maxLength: 120, autoComplete: 'address-level2' },
    { name: 'schedule', label: 'Toivottu aikataulu', type: 'text', maxLength: 120 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'company', label: 'Yritys tai taloyhtiö', type: 'text', maxLength: 120, autoComplete: 'organization' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: quoteForm,
}

/** Plain names of the collected data for the privacy notice (the labels are questions). */
export const privacyFieldNames = [
  'asiakastyyppi',
  'palvelu, jota tarjous koskee',
  'kuvaus hankkeesta',
  'kohteen paikkakunta',
  'toivottu aikataulu',
  'nimi',
  'yritys tai taloyhtiö',
  'sähköposti',
  'puhelinnumero',
]

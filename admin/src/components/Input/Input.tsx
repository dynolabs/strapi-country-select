import React, { forwardRef, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { Combobox, ComboboxOption, Field, Flex, Typography } from '@strapi/design-system';
import { FieldValue, InputProps } from '@strapi/strapi/admin';

import { countries } from '../../utils/countries';
import { getTranslation } from '../../utils/getTranslation';
import { CountryIcon } from '../CountryIcon';

type TProps = InputProps & FieldValue;

const Input = forwardRef<HTMLInputElement, TProps>((props, forwardedRef) => {
  // Destructure the props
  const {
    disabled = false,
    name,
    required = false,
    error,
    hint,
    placeholder,
    value,
    label,
    labelAction,
    onChange,
  } = props;

  const { formatMessage } = useIntl();
  const currentValue = typeof value === 'string' ? value : '';

  // The Combobox does not render its options while the input is empty when there
  // are more than 100 of them, so it cannot derive the label of the selected value.
  // Keep the input text in sync with the selected country ourselves.
  const getCountryName = (code: string) => countries.find((c) => c.code === code)?.name ?? '';
  const [textValue, setTextValue] = useState(() => getCountryName(currentValue));

  useEffect(() => {
    setTextValue(getCountryName(currentValue));
  }, [currentValue]);

  // Helper function to handle the onChange event
  const handleOnChange = (option: string) => {
    onChange({
      target: {
        name,
        value: option,
      },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  return (
    <Field.Root name={name} id={name} error={error} hint={hint} required={required}>
      <Field.Label action={labelAction}>{label}</Field.Label>

      <Combobox
        ref={forwardedRef}
        aria-label={formatMessage({
          id: getTranslation('form.label'),
          defaultMessage: 'Country select',
        })}
        disabled={disabled}
        value={currentValue}
        textValue={textValue}
        onTextValueChange={setTextValue}
        placeholder={placeholder}
        required={required}
        onChange={handleOnChange}
        autocomplete={{ type: 'list', filter: 'contains' }}
        startIcon={<CountryIcon code={currentValue} />}
      >
        {countries.map((country) => (
          <ComboboxOption key={country.name} value={country.code} textValue={country.name}>
            <Flex alignItems="center" gap="4px">
              <CountryIcon code={country.code} />
              <Typography>{country.name}</Typography>
            </Flex>
          </ComboboxOption>
        ))}
      </Combobox>

      <Field.Hint />
      <Field.Error />
    </Field.Root>
  );
});

export default Input;

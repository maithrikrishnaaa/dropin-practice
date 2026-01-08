import { FunctionComponent, h } from 'preact';
import { useState } from 'preact/hooks';
import './FieldForm.css';
import { Field, Input, Picker, Checkbox, Button } from '@adobe-commerce/elsie/components';

export const FieldForm: FunctionComponent = () => {
  const [firstName, setFirstName] = useState('');
  const [gender, setGender] = useState('');
  const [accepted, setAccepted] = useState(false);

  return (
    <form className="field-form">
      <Field label="Name">
        <Input value={firstName} name="firstName" onValue={(v: any) => setFirstName(v)} />
      </Field>


      <Field label="Gender">
        <Picker
          name="gender"
          value={gender}
          options={[
            { value: 'male', text: 'Male' },
            { value: 'female', text: 'Female' },
           
          ]}
          handleSelect={(e: Event) => setGender((e.target as HTMLSelectElement).value)}
        />
      </Field>

      <Field>
        <Checkbox name="accept" checked={accepted} onChange={(e: any) => setAccepted(e.target.checked)} label="I agree" />
      </Field>

      <div className="actions">
        <Button variant="primary" type="submit">Submit</Button>
      </div>
    </form>
  );
};

export default FieldForm;

import { startTransition, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { subscribe } from './subscribe';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type='submit' className='btn btn-primary' disabled={pending}>
      {pending ? 'Subscribing...' : 'Subscribe'}
    </button>
  );
}

function FormMessages({ error, success }: { error: string; success: boolean }) {
  const { pending } = useFormStatus();

  if (pending) return null;

  return (
    <>
      {error ? (
        <p className='text-danger mb-0' role='alert'>
          {error}
        </p>
      ) : null}
      {success ? <p className='text-success mb-0'>Successfully subscribed!</p> : null}
    </>
  );
}

/** Form action prop: FormData for free, auto reset, Transition + useFormStatus */
export default function ActionForm() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function action(formData: FormData) {
    const email = formData.get('email') as string;

    setError('');
    setSuccess(false);

    try {
      const result = await subscribe(email);

      if (!result.success) {
        startTransition(() => {
          setError(result.error);
        });
        return;
      }

      startTransition(() => {
        setSuccess(true);
      });
    } catch {
      startTransition(() => {
        setError('Something went wrong. Please try again.');
      });
    }
  }

  return (
    <form action={action} className='d-flex flex-column gap-2'>
      <input
        type='email'
        name='email'
        className='form-control'
        placeholder='Enter your email'
        required
      />

      <SubmitButton />
      <FormMessages error={error} success={success} />
    </form>
  );
}

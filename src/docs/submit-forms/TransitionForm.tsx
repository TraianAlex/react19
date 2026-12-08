import { useState, useTransition, type FormEvent } from 'react';
import { subscribe } from './subscribe';

/** onSubmit + useTransition: isPending for loading, wrap post-await updates */
export default function TransitionForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get('email') as string;

    setError('');
    setSuccess(false);

    startTransition(async () => {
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
        form.reset();
      } catch {
        startTransition(() => {
          setError('Something went wrong. Please try again.');
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className='d-flex flex-column gap-2'>
      <input
        type='email'
        name='email'
        className='form-control'
        placeholder='Enter your email'
        required
      />

      <button type='submit' className='btn btn-primary' disabled={isPending}>
        {isPending ? 'Subscribing...' : 'Subscribe'}
      </button>

      {error ? (
        <p className='text-danger mb-0' role='alert'>
          {error}
        </p>
      ) : null}
      {success ? <p className='text-success mb-0'>Successfully subscribed!</p> : null}
    </form>
  );
}

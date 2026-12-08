import { useState, type FormEvent } from 'react';
import { subscribe } from './subscribe';

/** Plain onSubmit: manual preventDefault, FormData, loading flag, and form.reset() */
export default function OnSubmitForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get('email') as string;

    setIsSubmitting(true);
    setError('');
    setSuccess(false);

    try {
      const result = await subscribe(email);

      if (!result.success) {
        setError(result.error);
        return;
      }

      setSuccess(true);
      form.reset();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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

      <button type='submit' className='btn btn-primary' disabled={isSubmitting}>
        {isSubmitting ? 'Subscribing...' : 'Subscribe'}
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

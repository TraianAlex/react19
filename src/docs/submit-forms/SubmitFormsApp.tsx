import OnSubmitForm from './OnSubmitForm';
import ActionForm from './ActionForm';
import TransitionForm from './TransitionForm';

const SubmitFormsApp = () => {
  return (
    <div className='container-fluid pb-5'>
      <header className='mb-4'>
        <h1 className='h3 mb-2'>Submit forms</h1>
        <p className='text-muted mb-2'>
          Interactive tutorial based on{' '}
          <a
            href='https://www.gmoniava.com/blog/react-forms-beyond-onsubmit'
            target='_blank'
            rel='noreferrer'
          >
            React Forms Beyond onSubmit
          </a>
          . Compare plain <code>onSubmit</code>, the form <code>action</code> prop, and{' '}
          <code>onSubmit</code> with <code>useTransition</code>.
        </p>
        <p className='small text-muted mb-0'>
          Shared mock API: ~1s delay. Use <code>test@example.com</code> to see an error; any other
          email succeeds. Familiarity with Transitions helps.
        </p>
      </header>

      <section className='card mb-4'>
        <div className='card-body'>
          <h2 className='h5 card-title'>1. Plain <code>onSubmit</code></h2>
          <p className='card-text text-muted'>
            Traditional client handler: call <code>preventDefault()</code>, build{' '}
            <code>FormData</code> yourself, track loading with a boolean, and call{' '}
            <code>form.reset()</code> only after success so failed emails stay in the field.
          </p>
          <div className='border rounded p-3 bg-light'>
            <OnSubmitForm />
          </div>
        </div>
      </section>

      <section className='card mb-4'>
        <div className='card-body'>
          <h2 className='h5 card-title'>
            2. Form <code>action</code> prop
          </h2>
          <p className='card-text text-muted'>
            React runs the function in a Transition, passes <code>FormData</code> directly, and
            resets uncontrolled fields when the action finishes without throwing. Use{' '}
            <code>useFormStatus</code> in child components for pending UI — updates before the first{' '}
            <code>await</code> can be deferred, so a manual loading flag may never show. Wrap
            post-<code>await</code> state updates in <code>startTransition</code>.
          </p>
          <ul className='small text-muted'>
            <li>No manual <code>preventDefault()</code></li>
            <li>
              Auto-reset even on handled errors (unless you preserve values with{' '}
              <code>defaultValue</code> + state)
            </li>
            <li>
              <code>useFormStatus</code> only works in children of the <code>&lt;form&gt;</code>
            </li>
          </ul>
          <div className='border rounded p-3 bg-light'>
            <ActionForm />
          </div>
        </div>
      </section>

      <section className='card mb-4'>
        <div className='card-body'>
          <h2 className='h5 card-title'>
            3. <code>onSubmit</code> + <code>useTransition</code>
          </h2>
          <p className='card-text text-muted'>
            Start the Transition yourself. Clear messages <em>before</em>{' '}
            <code>startTransition</code> so they disappear immediately. Use <code>isPending</code>{' '}
            for the button — no <code>useFormStatus</code> required. Still needs{' '}
            <code>preventDefault</code> and manual <code>form.reset()</code>. Unlike a Server
            Function on <code>action</code>, this cannot progressive-enhance without JavaScript.
          </p>
          <div className='border rounded p-3 bg-light'>
            <TransitionForm />
          </div>
        </div>
      </section>

      <section className='card mb-4'>
        <div className='card-body'>
          <h2 className='h5 card-title'>Comparison</h2>
          <div className='table-responsive'>
            <table className='table table-sm table-bordered align-middle mb-0'>
              <thead className='table-light'>
                <tr>
                  <th scope='col'>Behavior</th>
                  <th scope='col'>
                    Plain <code>onSubmit</code>
                  </th>
                  <th scope='col'>
                    <code>onSubmit</code> + <code>useTransition</code>
                  </th>
                  <th scope='col'>
                    Function passed to <code>action</code>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Prevent navigation</td>
                  <td>
                    <code>preventDefault()</code>
                  </td>
                  <td>
                    <code>preventDefault()</code>
                  </td>
                  <td>Automatic</td>
                </tr>
                <tr>
                  <td>Submitted values</td>
                  <td>Build <code>FormData</code></td>
                  <td>Build <code>FormData</code></td>
                  <td>Receives <code>FormData</code></td>
                </tr>
                <tr>
                  <td>Runs in a Transition</td>
                  <td>No (unless started)</td>
                  <td>Yes via <code>startTransition</code></td>
                  <td>Automatic</td>
                </tr>
                <tr>
                  <td>Loading indicator</td>
                  <td>Manual flag</td>
                  <td>
                    <code>isPending</code> / <code>useFormStatus</code>
                  </td>
                  <td>
                    <code>useFormStatus().pending</code> in a child
                  </td>
                </tr>
                <tr>
                  <td>Hide previous messages</td>
                  <td>Clear state at start</td>
                  <td>Clear before Transition</td>
                  <td>Hide while pending (<code>FormMessages</code>)</td>
                </tr>
                <tr>
                  <td>Reset uncontrolled fields</td>
                  <td>
                    <code>form.reset()</code>
                  </td>
                  <td>
                    <code>form.reset()</code> / <code>requestFormReset</code>
                  </td>
                  <td>Automatic if action does not throw</td>
                </tr>
                <tr>
                  <td>
                    <code>useOptimistic</code> / Error Boundary
                  </td>
                  <td>Needs a Transition</td>
                  <td>Supported</td>
                  <td>Supported</td>
                </tr>
                <tr>
                  <td>Progressive enhancement (Server Function)</td>
                  <td>Needs JS</td>
                  <td>Needs JS</td>
                  <td>Supported in a compatible framework</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className='card'>
        <div className='card-body'>
          <h2 className='h5 card-title'>Notes</h2>
          <ul className='mb-0 text-muted'>
            <li>
              These demos use <strong>uncontrolled</strong> inputs. Controlled fields work too —
              read from state and clear with <code>setEmail('')</code>; automatic{' '}
              <code>action</code> reset only applies to uncontrolled fields.
            </li>
            <li>
              Next step from the article: <code>useActionState</code> with <code>action</code> to
              store the result and expose <code>isPending</code> without separate message state or{' '}
              <code>useFormStatus</code> children.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default SubmitFormsApp;

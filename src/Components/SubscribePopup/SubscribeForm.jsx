import { useContext, useState } from 'react'
import axios from 'axios'
import { ShopContext } from '../../Context/ShopContext'

const defaults = { title: 'SUBSCRIBE', buttonText: 'Submit', message: 'By subscribing, you agree to receive marketing emails.' }

// Email sign-up form. Its words come from the admin panel.
export const SubscribeForm = ({ onDone }) => {

    const { settings, backendUrl } = useContext(ShopContext)
    const text = settings.popup || defaults

    const [email, setEmail] = useState('')
    const [status, setStatus] = useState('idle')   // idle | sending | done
    const [error, setError] = useState('')

    const onSubmit = async (e) => {
        e.preventDefault()
        if (status === 'sending') return

        setError('')
        setStatus('sending')
        try {
            await axios.post(backendUrl + '/api/subscriber/add', { email })
            setStatus('done')
            onDone?.()
        } catch (err) {
            setStatus('idle')
            setError(err.response?.data?.message || 'Could not subscribe. Check your connection and try again')
        }
    }

    if (status === 'done') {
        return (
            <div className='subscribe-done' role='status'>
                <h2 id='subscribe-title' className='subscribe-title'>You’re on the list</h2>
                <p className='subscribe-message'>We’ll email you when the next drop lands.</p>
            </div>
        )
    }

    return (
        <form onSubmit={onSubmit}>
            <h2 id='subscribe-title' className='subscribe-title'>{text.title}</h2>

            <input
                type='email'
                className='field subscribe-field'
                placeholder='Email'
                aria-label='Email address'
                autoComplete='email'
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                aria-invalid={error !== ''}
                aria-describedby={error ? 'subscribe-error' : undefined}
                required
            />

            {error && <p id='subscribe-error' className='subscribe-error' role='alert'>{error}</p>}

            <button type='submit' className='subscribe-btn' disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : text.buttonText}
            </button>

            {text.message && <p className='subscribe-message'>{text.message}</p>}
        </form>
    )
}

import { Form } from '@inertiajs/react'
import { useState } from 'react'
import { routes } from 'app/generated/routes'
import { Button } from 'app/resources/js/components/button.tsx'
import { TextField } from 'app/resources/js/components/text-field.tsx'
import AuthLayout from 'app/resources/js/layouts/auth-layout.tsx'

export default function TwoFactorChallenge() {
    const [recovery, setRecovery] = useState(false)
    return (
        <AuthLayout
            title="Two-factor authentication"
            description={
                recovery
                    ? 'Enter one of the recovery codes you saved when you turned two-factor authentication on.'
                    : 'Enter the code from your authenticator app.'
            }
        >
            <Form action={routes.auth.twoFactorChallenge.store()} resetOnError className="grid gap-5">
                {({ errors, processing }) => (
                    <>
                        {recovery ? (
                            <TextField
                                key="recoveryCode"
                                label="Recovery code"
                                name="recoveryCode"
                                autoComplete="off"
                                required
                                autoFocus
                                error={errors.recoveryCode}
                            />
                        ) : (
                            <TextField
                                key="code"
                                label="Code"
                                name="code"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                required
                                autoFocus
                                error={errors.code}
                            />
                        )}
                        <Button disabled={processing}>Sign in</Button>
                        <button
                            type="button"
                            onClick={() => setRecovery(!recovery)}
                            className="text-sm text-zinc-600 underline underline-offset-4 dark:text-zinc-400"
                        >
                            {recovery ? 'Use a code from the app instead' : 'Use a recovery code instead'}
                        </button>
                    </>
                )}
            </Form>
        </AuthLayout>
    )
}

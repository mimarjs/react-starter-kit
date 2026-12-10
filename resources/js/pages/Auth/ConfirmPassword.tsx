import { Form } from '@inertiajs/react'
import { routes } from 'app/generated/routes'
import { Button } from 'app/resources/js/components/button.tsx'
import { TextField } from 'app/resources/js/components/text-field.tsx'
import AuthLayout from 'app/resources/js/layouts/auth-layout.tsx'

export default function ConfirmPassword() {
    return (
        <AuthLayout title="Confirm your password" description="This part of the application asks for your password again before you go on.">
            <Form action={routes.auth.confirmPassword.store()} resetOnError className="grid gap-5">
                {({ errors, processing }) => (
                    <>
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            autoFocus
                            error={errors.password}
                        />
                        <Button disabled={processing}>Confirm</Button>
                    </>
                )}
            </Form>
        </AuthLayout>
    )
}

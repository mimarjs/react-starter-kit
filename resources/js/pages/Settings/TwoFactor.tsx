import { Form, router } from '@inertiajs/react'
import type { PageProps } from 'mimarjs/client'
import { routes } from 'app/generated/routes'
import type { edit } from 'app/http/handlers/settings/two-factor'
import { Button } from 'app/resources/js/components/button.tsx'
import { Section } from 'app/resources/js/components/section.tsx'
import { Status } from 'app/resources/js/components/status.tsx'
import { TextField } from 'app/resources/js/components/text-field.tsx'
import SettingsLayout from 'app/resources/js/layouts/settings-layout.tsx'

const showCodes = () => router.reload({ only: ['recoveryCodes'] })

export default function TwoFactor({ enabled, setup, recoveryCodes, flash }: PageProps<typeof edit>) {
    return (
        <SettingsLayout title="Two-factor authentication">
            <Section
                title="Two-factor authentication"
                description="When it is on, signing in asks for a code from an authenticator app on your phone as well as your password."
            >
                <div className="grid gap-5">
                    {flash.status !== null && <Status>{flash.status}</Status>}
                    {enabled ? (
                        <>
                            <p className="text-sm">Two-factor authentication is on.</p>
                            <Form action={routes.settings.twoFactor.destroy()} options={{ preserveScroll: true }}>
                                {({ processing }) => (
                                    <Button variant="danger" disabled={processing}>
                                        Turn off
                                    </Button>
                                )}
                            </Form>
                        </>
                    ) : setup === null ? (
                        <Form action={routes.settings.twoFactor.store()} options={{ preserveScroll: true }}>
                            {({ processing }) => <Button disabled={processing}>Turn on</Button>}
                        </Form>
                    ) : (
                        <>
                            <p className="text-sm">
                                Scan the QR code with your authenticator app (1Password, Google Authenticator, Authy…), or type the setup
                                key into it. Then enter the code it shows.
                            </p>
                            <div
                                className="size-48 rounded-md bg-white p-2"
                                // The SVG is made on the server from the setup URL: it holds no markup from the user.
                                // biome-ignore lint/security/noDangerouslySetInnerHtml: an SVG the server drew
                                dangerouslySetInnerHTML={{ __html: setup.qrCode }}
                            />
                            <p className="text-sm">
                                Setup key: <code className="font-mono break-all select-all">{setup.key}</code>
                            </p>
                            <Form
                                action={routes.settings.twoFactor.update()}
                                options={{ preserveScroll: true }}
                                resetOnError
                                onSuccess={showCodes}
                                className="grid gap-5"
                            >
                                {({ errors, processing }) => (
                                    <>
                                        <TextField
                                            label="Code"
                                            name="code"
                                            inputMode="numeric"
                                            autoComplete="one-time-code"
                                            required
                                            error={errors.code}
                                        />
                                        <div className="flex gap-3">
                                            <Button disabled={processing}>Confirm</Button>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                onClick={() =>
                                                    router.delete(routes.settings.twoFactor.destroy.url(), { preserveScroll: true })
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </>
                    )}
                </div>
            </Section>

            {enabled && (
                <Section
                    title="Recovery codes"
                    description="If you lose your phone, each of these codes signs you in once in place of a code from the app. Keep them somewhere safe."
                >
                    <div className="grid gap-5">
                        {recoveryCodes === undefined ? (
                            <div>
                                <Button type="button" variant="secondary" onClick={showCodes}>
                                    Show recovery codes
                                </Button>
                            </div>
                        ) : (
                            <ul
                                className="grid gap-1 rounded-md bg-zinc-100 p-4 font-mono text-sm dark:bg-zinc-800"
                                aria-label="Recovery codes"
                            >
                                {recoveryCodes.map((code) => (
                                    <li key={code}>{code}</li>
                                ))}
                            </ul>
                        )}
                        <Form action={routes.settings.twoFactor.regenerate()} options={{ preserveScroll: true }} onSuccess={showCodes}>
                            {({ processing }) => (
                                <Button variant="secondary" disabled={processing}>
                                    Make new recovery codes
                                </Button>
                            )}
                        </Form>
                    </div>
                </Section>
            )}
        </SettingsLayout>
    )
}

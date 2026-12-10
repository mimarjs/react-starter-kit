import { Form, Link } from '@inertiajs/react'
import type { PageProps } from 'mimarjs/client'
import { routes } from 'app/generated/routes'
import type { index } from 'app/http/handlers/settings/teams'
import { Button } from 'app/resources/js/components/button.tsx'
import { Section } from 'app/resources/js/components/section.tsx'
import { Status } from 'app/resources/js/components/status.tsx'
import { TextField } from 'app/resources/js/components/text-field.tsx'
import SettingsLayout from 'app/resources/js/layouts/settings-layout.tsx'

const roleNames = { owner: 'Owner', admin: 'Admin', member: 'Member' }

export default function Teams({ teams, flash }: PageProps<typeof index>) {
    return (
        <SettingsLayout title="Teams">
            <Section title="Your teams" description="The teams you are on. Switch between them in the menu at the top.">
                <div className="grid gap-5">
                    {flash.status !== null && <Status>{flash.status}</Status>}
                    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                        {teams!.all.map((team) => (
                            <li key={team.id} className="flex items-center justify-between gap-4 py-3">
                                <Link
                                    href={routes.settings.teams.show({ team: team.id })}
                                    className="font-medium underline-offset-4 hover:underline"
                                >
                                    {team.name}
                                </Link>
                                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                                    {team.personal ? 'Personal · ' : ''}
                                    {roleNames[team.role]}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            <Section title="Make a team" description="You will be its owner, and can invite people to it.">
                <Form action={routes.settings.teams.store()} resetOnSuccess className="grid gap-5">
                    {({ errors, processing }) => (
                        <>
                            <TextField label="Name" name="name" required error={errors.name} />
                            <div>
                                <Button disabled={processing}>Make the team</Button>
                            </div>
                        </>
                    )}
                </Form>
            </Section>
        </SettingsLayout>
    )
}

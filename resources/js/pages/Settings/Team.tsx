import { Form, router } from '@inertiajs/react'
import type { PageProps } from 'mimarjs/client'
import { routes } from 'app/generated/routes'
import type { show } from 'app/http/handlers/settings/teams'
import { Button } from 'app/resources/js/components/button.tsx'
import { Section } from 'app/resources/js/components/section.tsx'
import { Status } from 'app/resources/js/components/status.tsx'
import { TextField } from 'app/resources/js/components/text-field.tsx'
import SettingsLayout from 'app/resources/js/layouts/settings-layout.tsx'

const roleNames = { owner: 'Owner', admin: 'Admin', member: 'Member' }

const select = 'rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900'

export default function Team({ team, role, members, invitations, can, auth, flash }: PageProps<typeof show>) {
    const keep = { preserveScroll: true }
    return (
        <SettingsLayout title={team.name}>
            {flash.status !== null && <Status>{flash.status}</Status>}

            <Section
                title="Team name"
                description={team.personal ? 'Your personal team, made when you signed up.' : 'The name everyone on the team sees.'}
            >
                <Form action={routes.settings.teams.update({ team: team.id })} options={keep} className="grid gap-5">
                    {({ errors, processing }) => (
                        <>
                            <TextField
                                label="Name"
                                name="name"
                                defaultValue={team.name}
                                required
                                disabled={!can.update}
                                error={errors.name}
                            />
                            {can.update && (
                                <div>
                                    <Button disabled={processing}>Save</Button>
                                </div>
                            )}
                        </>
                    )}
                </Form>
            </Section>

            <Section title="Members" description="An admin can rename the team, invite people and manage its members.">
                <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {members.map((member) => (
                        <li key={member.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                            <div>
                                <p className="font-medium">{member.name}</p>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400">{member.email}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {can.update && member.role !== 'owner' ? (
                                    <select
                                        aria-label={`${member.name}’s role`}
                                        value={member.role}
                                        onChange={(event) =>
                                            router.patch(
                                                routes.settings.teamMembers.update.url({ team: team.id, user: member.id }),
                                                { role: event.target.value },
                                                keep,
                                            )
                                        }
                                        className={select}
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="member">Member</option>
                                    </select>
                                ) : (
                                    <span className="text-sm text-zinc-600 dark:text-zinc-400">{roleNames[member.role]}</span>
                                )}
                                {member.id === auth.user?.id
                                    ? role !== 'owner' && (
                                          <Button
                                              type="button"
                                              variant="secondary"
                                              onClick={() =>
                                                  window.confirm(`Leave ${team.name}?`) &&
                                                  router.delete(routes.settings.teamMembers.destroy.url({ team: team.id, user: member.id }))
                                              }
                                          >
                                              Leave
                                          </Button>
                                      )
                                    : can.update &&
                                      member.role !== 'owner' && (
                                          <Button
                                              type="button"
                                              variant="secondary"
                                              onClick={() =>
                                                  router.delete(
                                                      routes.settings.teamMembers.destroy.url({ team: team.id, user: member.id }),
                                                      keep,
                                                  )
                                              }
                                          >
                                              Remove
                                          </Button>
                                      )}
                            </div>
                        </li>
                    ))}
                </ul>
            </Section>

            {can.update && (
                <Section title="Invite someone" description="They get an email with a link that adds them to the team.">
                    <div className="grid gap-5">
                        <Form
                            action={routes.settings.teamInvitations.store({ team: team.id })}
                            options={keep}
                            resetOnSuccess
                            className="grid gap-5"
                        >
                            {({ errors, processing }) => (
                                <>
                                    <TextField label="Email address" name="email" type="email" required error={errors.email} />
                                    <div className="grid gap-1.5">
                                        <label htmlFor="role" className="text-sm font-medium">
                                            Role
                                        </label>
                                        <select id="role" name="role" defaultValue="member" className={select}>
                                            <option value="member">Member</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </div>
                                    <div>
                                        <Button disabled={processing}>Invite</Button>
                                    </div>
                                </>
                            )}
                        </Form>
                        {invitations.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium">Waiting to accept</h3>
                                <ul className="mt-2 divide-y divide-zinc-200 dark:divide-zinc-800">
                                    {invitations.map((invitation) => (
                                        <li key={invitation.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                                            <span>
                                                {invitation.email} · {roleNames[invitation.role]}
                                            </span>
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                onClick={() =>
                                                    router.delete(
                                                        routes.settings.teamInvitations.destroy.url({
                                                            team: team.id,
                                                            invitation: invitation.id,
                                                        }),
                                                        keep,
                                                    )
                                                }
                                            >
                                                Cancel
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Section>
            )}

            {can.delete && (
                <Section title="Delete the team" description="Its members leave it, and it cannot be undone.">
                    <Form
                        action={routes.settings.teams.destroy({ team: team.id })}
                        onBefore={() => window.confirm(`Delete ${team.name}? This cannot be undone.`)}
                    >
                        {({ processing }) => (
                            <Button variant="danger" disabled={processing}>
                                Delete the team
                            </Button>
                        )}
                    </Form>
                </Section>
            )}
        </SettingsLayout>
    )
}

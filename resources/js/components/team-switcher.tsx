import { router, usePage } from '@inertiajs/react'
import type { SharedProps } from 'mimarjs/client'
import { routes } from 'app/generated/routes'

/** The team the user works in, and a menu to switch to another of theirs. */
export function TeamSwitcher() {
    const { teams } = usePage<SharedProps>().props
    if (teams === null) return null
    return (
        <select
            aria-label="Team"
            value={teams.current.id}
            onChange={(event) =>
                router.put(routes.currentTeam.update.url(), { team: Number(event.target.value) }, { preserveScroll: true })
            }
            className="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
            {teams.all.map((team) => (
                <option key={team.id} value={team.id}>
                    {team.name}
                </option>
            ))}
        </select>
    )
}

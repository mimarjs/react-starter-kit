import { usePage } from '@inertiajs/react'
import { routes } from 'app/generated/routes'

/** “Continue with …” for each social login provider set up in .env, above the form. */
export function SocialLogin() {
    const { providers } = usePage<{ providers: { name: string; label: string }[] }>().props
    if (providers.length === 0) return null
    return (
        <div className="mb-5 grid gap-3">
            {providers.map(({ name, label }) => (
                <a
                    key={name}
                    href={routes.auth.socialLogin.create.url({ provider: name })}
                    className="inline-flex items-center justify-center rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
                >
                    Continue with {label}
                </a>
            ))}
            <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                or
                <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            </div>
        </div>
    )
}

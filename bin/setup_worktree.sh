#!/usr/bin/env bash

set -euo pipefail

# Resolve the target checkout from this script, even when invoked outside the checkout.
target_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
source_root="${PROJECT_WORKTREE_SOURCE_PATH:-}"
dry_run=0

usage() {
    echo 'Usage: bash bin/setup_worktree.sh [--source PATH] [--dry-run]'
}

while [[ $# -gt 0 ]]; do
    case "$1" in
        --source)
            if [[ $# -lt 2 ]]; then
                echo '--source requires a path' >&2
                exit 2
            fi
            source_root="$2"
            shift 2
            ;;
        --dry-run)
            dry_run=1
            shift
            ;;
        --help|-h)
            usage
            exit 0
            ;;
        *)
            echo "Unknown argument: $1" >&2
            usage >&2
            exit 2
            ;;
    esac
done

if [[ -z "$source_root" ]]; then
    if git -C "$target_root" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
        # Git lists the main checkout first so child worktrees copy from the main checkout.
        source_root="$(git -C "$target_root" worktree list --porcelain | sed -n '1s/^worktree //p')"
    else
        echo 'Not inside a Git worktree. Pass --source PATH explicitly.' >&2
        exit 1
    fi
fi
source_root="$(cd "$source_root" && pwd -P)"

echo "Source checkout: $source_root"
echo "Target checkout: $target_root"

# Copy rather than symlink: editing this worktree's settings must not mutate the source checkout.
# Preserve existing files and links, including broken links requiring manual repair.
if [[ -e "$target_root/.env" || -L "$target_root/.env" ]]; then
    echo 'Preserving existing .env'
elif [[ ! -f "$source_root/.env" ]]; then
    echo 'No source .env found; skipping .env copy (create .env from .env.example if required).'
elif [[ "$dry_run" -eq 1 ]]; then
    echo 'Would copy .env from the source checkout'
else
    cp -p "$source_root/.env" "$target_root/.env"
    echo 'Copied .env from the source checkout'
fi

# Add project-specific dependency installation below once your stack is chosen, for example:
#   pnpm install --frozen-lockfile
#   uv sync --frozen
#   cargo fetch --locked
if [[ "$dry_run" -eq 1 ]]; then
    echo 'Dry run complete. Add stack-specific dependency setup commands to bin/setup_worktree.sh.'
else
    cd "$target_root"
    echo 'Worktree environment prepared. Configure stack-specific install commands in bin/setup_worktree.sh as needed.'
fi

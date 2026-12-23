// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
import { EntityAvatar, cn } from '@mochi/web'
import type { WordsHeaderPlayer } from '../lib/header-model'

interface PlayerScoresProps {
  players: WordsHeaderPlayer[]
  assetUrl: (player: string, slot: 'avatar' | 'style') => string | null
}

/**
 * Every player in turn order with their score, the one to move marked. Two to
 * four of them: one column beside the board, two above it on a narrow view.
 */
export function PlayerScores({ players, assetUrl }: PlayerScoresProps) {
  return (
    <ul className='grid min-h-0 grid-cols-2 gap-1 overflow-y-auto lg:grid-cols-1'>
      {players.map((player) => (
        <li
          key={player.playerNumber}
          aria-current={player.isCurrentTurn || undefined}
          className={cn(
            'flex min-w-0 items-center gap-2 rounded-md px-2 py-1 text-sm',
            player.isCurrentTurn && 'bg-primary/15'
          )}
        >
          <EntityAvatar
            src={player.identity ? assetUrl(player.identity, 'avatar') : null}
            styleUrl={
              player.identity ? assetUrl(player.identity, 'style') : null
            }
            name={player.name}
            size='xs'
            className='shrink-0'
          />
          <span className='min-w-0 flex-1 truncate font-medium'>
            {player.label}
          </span>
          <span className='shrink-0 font-semibold tabular-nums'>
            {player.score}
          </span>
        </li>
      ))}
    </ul>
  )
}

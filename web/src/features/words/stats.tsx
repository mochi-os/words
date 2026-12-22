// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
import { useMemo } from 'react'
import { useLingui } from '@lingui/react/macro'
import { GameStatsPage, summariseGames, useAuthStore } from '@mochi/web'
import type { GameListItem } from '@/api/games'
import { useGamesQuery } from '@/hooks/useGames'

const SEATS = [1, 2, 3, 4] as const

/** Everyone seated in the game, the viewer included. */
function players(game: GameListItem) {
  return SEATS.slice(0, game.player_count).flatMap((seat) => {
    const id = game[`player${seat}`]
    return id ? [{ id, name: game[`player${seat}_name`] ?? '' }] : []
  })
}

export function WordsStats() {
  const { t } = useLingui()
  const gamesQuery = useGamesQuery()
  const { identity: me } = useAuthStore()

  const stats = useMemo(() => {
    const games: GameListItem[] = gamesQuery.data?.games ?? []
    return summariseGames(
      games.map((game) => ({
        id: game.id,
        status: game.status,
        winner: game.winner,
        updated: game.updated,
        // A game of three or four counts once against each other player.
        opponents: players(game).filter((player) => player.id !== me),
      })),
      me ?? ''
    )
  }, [gamesQuery.data?.games, me])

  return (
    <GameStatsPage
      title={t`Statistics`}
      stats={stats}
      isLoading={gamesQuery.isLoading || !me}
      error={gamesQuery.error}
      onRetry={gamesQuery.refetch}
      labels={{
        played: t`Played`,
        won: t`Won`,
        lost: t`Lost`,
        drawn: t`Drawn`,
        opponent: t`Opponent`,
        empty: t`No completed games`,
      }}
    />
  )
}

import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import React from 'react'
import { Button } from '../ui/button'
import { Calendar23 } from '../ui/calendar-23'
import { Calendar } from '../ui/calendar'

export default function CreateOrder({
  initPageResult,
  params,
  searchParams,
}: AdminViewServerProps) {
  return (
    <DefaultTemplate
      i18n={initPageResult.req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={initPageResult.req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={initPageResult.req.user || undefined}
      className="h-full"
      visibleEntities={initPageResult.visibleEntities}
    >
      <div className="flex flex-col gap-4 items-center justify-center"> 
      <Button>Create Order</Button>
      <Calendar23 />
      <Calendar/>
      </div>
    </DefaultTemplate>
  )
}

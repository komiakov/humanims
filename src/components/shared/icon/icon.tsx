import { icons as mdi } from '@iconify-json/mdi'
import { icons as solar } from '@iconify-json/solar'
import { getIconData, iconToSVG } from '@iconify/utils'

const collections = { solar, mdi }

type Pack = keyof typeof collections

type IconProps = {
  name: `${Pack}:${string}`
  size?: number
  className?: string
}

export default function Icon({ name, size = 18, className }: IconProps)  {
  const [pack, iconName] = name.split(':') as [Pack, string]
  const icon = getIconData(collections[pack], iconName)

  if (!icon) return null

  const { attributes, body } = iconToSVG(icon, { height: size })

  return (
    <svg
      {...attributes}
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  )
}

import { Button, IconButton, LinkButton } from '../src';
import { createRef } from 'react';
const action = createRef<HTMLButtonElement>();
const link = createRef<HTMLAnchorElement>();
const compact: boolean = Boolean(action.current);
export const examples = (
  <>
    <Button onClick={(e) => e.currentTarget.checkValidity()} />
    <Button href="/docs" onClick={(e) => e.currentTarget.href} />
    <Button ref={action} onClick={(e) => e.currentTarget.disabled} />
    <Button href="/docs" ref={link} onClick={(e) => e.currentTarget.href} />
    <Button iconOnly aria-label="切换" />
    <Button iconOnly={compact} aria-label="收藏" />
    {/* @ts-expect-error conditional icon mode still needs an accessible name */}
    <Button iconOnly={compact} />
    {/* @ts-expect-error missing accessible name */}
    <Button iconOnly />
    {/* @ts-expect-error cannot use a button ref on a link */}
    <Button href="/docs" ref={action} />
    {/* @ts-expect-error wrong target */}
    <Button href="/docs" onClick={(e) => e.currentTarget.checkValidity()} />
    <IconButton label="切换" />
    <LinkButton href="/docs" target="_blank" />
  </>
);

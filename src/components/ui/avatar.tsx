type AvatarProps = {
  initials: string;
};

export function Avatar({ initials }: AvatarProps) {
  return <div className="avatar">{initials}</div>;
}

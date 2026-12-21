export function UserProfileImage(props) {
  return (
    <img
      data-element-id="user-profile-image"
      className="w-full h-full object-cover error-fallback-gray"
      {...props}
    />
  );
}

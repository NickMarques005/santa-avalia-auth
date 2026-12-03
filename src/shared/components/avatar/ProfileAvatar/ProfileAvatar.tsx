import styles from "./ProfileAvatar.module.scss";
import { ProfileAvatarProps } from "./types";
import { LuUser } from "react-icons/lu";

const ProfileAvatar = ({
  avatarImage
}: ProfileAvatarProps) => {

  return (
    <div className={styles.avatarContainer}>
      {avatarImage ? (
        <img src={avatarImage} alt="Avatar" className={styles.avatarImage} />
      ) : (
        <div className={styles.defaultAvatar}>
          <LuUser style={{ borderRadius: "50%" }} size={18} color="#fff" />
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;
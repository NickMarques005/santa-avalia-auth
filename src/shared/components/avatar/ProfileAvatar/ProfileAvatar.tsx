import styles from "./ProfileAvatar.module.scss";
import { ProfileAvatarProps } from "./types";
import { FaUser } from "react-icons/fa6";

const ProfileAvatar = ({
  avatarImage
}: ProfileAvatarProps) => {

  return (
    <div className={styles.avatarContainer}>
      {avatarImage ? (
        <img src={avatarImage} alt="Avatar" className={styles.avatarImage} />
      ) : (
        <div className={styles.defaultAvatar}>
          <FaUser style={{ borderRadius: "50%" }} size={18} color="#fff" />
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;
import { GoGitMerge } from 'react-icons/go';
import { MdVerifiedUser } from 'react-icons/md';
import { RiUserAddFill } from 'react-icons/ri';
import { AiOutlineUpload } from 'react-icons/ai';
import { FaLock, FaStar } from 'react-icons/fa';
import { IoSync } from 'react-icons/io5';
import { FaTag } from 'react-icons/fa';
import { MdWarning } from 'react-icons/md';
import { FaFileExport } from 'react-icons/fa6';

export const ActivityTypeIcon = {
  VALIDATION_PASSED: <MdVerifiedUser className='h-4 w-4'/>,
  REVIEW_REQUEST: <GoGitMerge className='h-4 w-4'/>,
  USER_JOIN: <RiUserAddFill className='h-4 w-4'/>,
  VERSION_BUMP: <AiOutlineUpload className='h-4 w-4'/>,
  SECURITY: <FaLock className='h-4 w-4'/>,
  PIPELINE_SYNC: <IoSync className='h-4 w-4'/>,
  TAG_UPDATE: <FaTag className='h-4 w-4'/>,
  MILESTONE_REACHED: <FaStar className='h-4 w-4'/>,
  WARNING: <MdWarning className='h-4 w-4'/>,
  EXPORT_COMPLETED: <FaFileExport className='h-4 w-4'/>,
} as const;

export type ActivityTextPart = {
  text: string;
  code?: boolean;
};

export type Activity = {
  id: string;
  type: keyof typeof ActivityTypeIcon;
  title: ActivityTextPart[];
  createdAt: string;
};

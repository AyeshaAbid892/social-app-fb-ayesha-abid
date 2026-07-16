import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFriends } from '../hooks/useFriends';
import { storage } from '../utils/storage';
import PageWithSidebar from '../components/layout/PageWithSidebar';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

export default function FriendsPage() {
  const { currentUser } = useAuth();
  const { getFriendIds, removeFriend } = useFriends();
  const [toRemove, setToRemove] = useState(null);

  const friendIds = getFriendIds(currentUser.id);
  const friends = storage.getUsers().filter((u) => friendIds.includes(u.id));

  return (
    <PageWithSidebar>
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Friends <span className="text-gray-400 font-normal">({friends.length})</span>
      </h1>

      {friends.length === 0 && (
        <div className="card p-10 text-center text-gray-400">
          You don't have any friends yet. Check your suggestions on the home feed!
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {friends.map((friend) => (
          <div key={friend.id} className="card p-4 flex items-center gap-3">
            <Link to={`/profile/${friend.id}`}>
              <Avatar src={friend.avatar} name={friend.name} size="md" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link to={`/profile/${friend.id}`} className="font-medium text-sm text-gray-900 dark:text-gray-100 hover:underline truncate block">
                {friend.name}
              </Link>
              <button
                onClick={() => setToRemove(friend)}
                className="text-xs text-gray-400 hover:text-rose-600 mt-1"
              >
                Remove Friend
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!toRemove} onClose={() => setToRemove(null)} title="Remove friend?">
        <p className="text-sm text-gray-500 mb-5">
          {toRemove && `${toRemove.name} will be removed from your friends list.`}
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setToRemove(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              removeFriend(currentUser.id, toRemove.id);
              setToRemove(null);
            }}
          >
            Remove
          </Button>
        </div>
      </Modal>
    </PageWithSidebar>
  );
}

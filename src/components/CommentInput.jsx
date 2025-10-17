import React from 'react';
import { Trash2 } from 'lucide-react';

const CommentInput = ({ comments, addComment, updateComment, removeComment }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
      <div className="flex justify-between items-center mb-3">
        <label className="text-white font-semibold">Review Comments</label>
        <button
          onClick={addComment}
          className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-lg text-sm hover:bg-purple-500/30 transition-all"
        >
          Add Comment
        </button>
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {comments.map((comment, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={comment}
              onChange={(e) => updateComment(index, e.target.value)}
              placeholder={`Comment ${index + 1}...`}
              className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            {comments.length > 1 && (
              <button
                onClick={() => removeComment(index)}
                className="p-2.5 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentInput;

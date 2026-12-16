import _db from "../database/postgres.db.js";
import NotificationService from "./notification.service.js";
import SocketService from "./socket.service.js";

export default class PostService {

    static post = _db.getRepository("Posts");
    static like = _db.getRepository("Likes");
    static follow = _db.getRepository("Follows");
    static comment = _db.getRepository("Comments");
    static socketService = new SocketService();
    static async addPost(payload) {
        const newPost = PostService.post.create({
            title: payload.title,
            body: payload.body,
            user_id: payload.user_id,
            likes_count: 0
        });

        await PostService.post.save(newPost);

        return newPost;
    }

    static async getPost(user_id) {

        const posts = await this.post
            .createQueryBuilder("p")
            .leftJoin("user", "u", "p.user_id = u.id")
            .select([
                "title",
                "body",
                "user_id",
                "likes_count"
            ])
            .addSelect("p.id", "id")
            .addSelect("p.created_at", "created_at")
            .addSelect("u.name", "author_name")
            .addSelect("u.avatarLink", "author_avatar")
            .getRawMany();

        // const post = await PostService.post.find({
        //     where:{user_id:user_id}
        // });

        const like = await this.like
            .createQueryBuilder("l")
            .where({ user_id: user_id })
            .getRawMany();
        for (let i = 0; i < posts.length; i++) {
            posts[i].liked_by_me = false;
            for (let j = 0; j < like.length; j++) {
                if (like[j].posts_id == posts[i].id) {
                    posts[i].liked_by_me = true;
                }
            }
        }
        return posts;
    }

    static async getPosts(payload) {
        // const follow = await PostService.follow.find({
        //     where:{following_user_id: payload.following_user_id,
        //     followed_user_id: payload.user_id}
        // });

        const follow = await this.follow
            .createQueryBuilder("f")
            .where({ following_user_id: payload.following_user_id, followed_user_id: payload.user_id })
            .getRawMany();
        if (follow) {
            // const post = await PostService.post.find({
            //     where:{user_id: payload.user_id}
            // });

            const post = await this.post
                .createQueryBuilder("p")
                .where({ user_id: payload.user_id })
                .getRawMany();
            return post;
        }
        throw new Error("duq flw cheq");
    }

    static async changePost(payload) {
        const post = await PostService.post.find({
            where: { id: payload.id }
        });
        if (post) {
            const changePost = await PostService.post.update({
                id: payload.id,
                user_id: payload.user_id
            }, {
                title: payload.title,
                body: payload.body
            });
            return changePost;
        }

    }

    static async deletePost(payload) {
        const post = await PostService.post.findOne({
            where: { id: payload.id }
        });
        if (post) {
            const deletePost = await PostService.post.delete({
                id: payload.id,
                user_id: payload.user_id
            });
            return deletePost;
        }
    }

    static async getPostsById(payload) {
        const posts = await this.post
            .createQueryBuilder("p")
            .leftJoin("user", "u", "p.user_id = u.id")
            .select([
                "title",
                "body",
                "user_id",
                "likes_count"
            ])
            .addSelect("p.id", "id")
            .addSelect("p.created_at", "created_at")
            .addSelect("u.name", "author_name")
            .addSelect("u.avatarLink", "author_avatar")
            .where({ user_id: payload.userId })
            .getRawMany();

        // const likes = await PostService.like.find({
        //     where:{user_id:payload.tokenId}
        // })

        const likes = await this.like
            .createQueryBuilder("l")
            .select("l.id", "id")
            .addSelect("l.post_id", "post_id")
            .addSelect("l.user_id", "user_id")
            .where({ user_id: payload.tokenId })
            .getRawMany();

            for (let i = 0; i < posts.length; i++) {
            posts[i].liked_by_me = false;
            for (let j = 0; j < likes.length; j++) {
                if (likes[j].post_id == posts[i].id) {
                    posts[i].liked_by_me = true;
                }

            }
        }


        // post[0].liked_by_me = true;
        return posts;
    }

    static async likePost(payload) {

        const like = await PostService.like.findOne({
            where: {
                post_id: payload.post_id,
                user_id: payload.user_id
            }
        });

        if (!like) {
            const newLike = PostService.like.create({
                post_id: payload.post_id,
                user_id: payload.user_id
            });
            await PostService.like.save(newLike);
            const post = await PostService.post.findOne({ where: { id: payload.post_id } });
            const c = await PostService.post.update({ id: post.id },
                {
                    likes_count: ++post.likes_count
                }
            );
            const notification = await NotificationService.SaveNotification({
                user_id: post.user_id,
                sender_id: payload.user_id
            }, "like");
            this.socketService.sendNotifications(post.user_id, notification);
            return {
                likes_count:post.likes_count
                }
        }
        
    }

    static async deleteLike(payload) {
        const searchLike = await PostService.like.findOne({
            where: {
                post_id: payload.post_id,
                user_id: payload.user_id
            }
        });
        if (searchLike) {
            const deleteLike = await PostService.like.delete({
                post_id: payload.post_id,
                user_id: payload.user_id
            });
            const post = await PostService.post.findOne({ where: { id: payload.post_id } });
            const c = await PostService.post.update({ id: post.id },
                {
                    likes_count: --post.likes_count
                }
            )
            return{
                likes_count: post.likes_count
            };
        }
    }

    static async addComment(payload) {
        const postKa = await PostService.post.findOne({
            where: { id: payload.post_id }
        });
        if (postKa) {
            const addComment = PostService.comment.create({
                post_id: payload.post_id,
                user_id: payload.user_id,
                body: payload.body
            });
            await PostService.comment.save(addComment);
            const notification = await NotificationService.SaveNotification({
                user_id: postKa.user_id,
                sender_id: payload.user_id
            }, "comment");
            
            this.socketService.sendNotifications(postKa.user_id, notification);
            return addComment;
        }
    }

    static async getComments(payload) {
        const getComments = this.comment
            .createQueryBuilder("c")
            .leftJoin("user", "u", "u.id = c.user_id")
            .select([
                "c.id AS id",
                "c.post_id AS post_id",
                "c.user_id AS user_id",
                "c.body AS body",
                "c.created_at AS created_at",
                "u.name AS actor_name",
                "u.avatarLink AS actor_avatar"
            ])
            .where({ post_id: payload.post_id })
            .getRawMany();
        return getComments;
    }

    static async deleteComment(payload) {
        const comment = await PostService.comment.findOne({ where: { id: payload.commentId, user_id: payload.user_id } });
        if (comment) {
            const deleteComment = await PostService.comment.delete({
                id: payload.commentId
            });
            return deleteComment;
        }
    }

}



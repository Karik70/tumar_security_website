import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createContactRequest } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Contact form submission
  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Имя обязательно"),
        phone: z.string().min(1, "Телефон обязателен"),
        email: z.string().email("Некорректный email"),
        objectType: z.string().optional(),
        comment: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        // Save to database
        const contactRequest = await createContactRequest({
          name: input.name,
          phone: input.phone,
          email: input.email,
          objectType: input.objectType || null,
          comment: input.comment || null,
        });

        // Send notification to owner
        const objectTypeLabel = input.objectType || "Не указан";
        const commentText = input.comment || "Не указан";
        
        await notifyOwner({
          title: `Новая заявка от ${input.name}`,
          content: `
📋 **Новая заявка с сайта Тұмар Жарық**

👤 **Имя:** ${input.name}
📞 **Телефон:** ${input.phone}
📧 **Email:** ${input.email}
🏢 **Тип объекта:** ${objectTypeLabel}
💬 **Комментарий:** ${commentText}

---
Заявка сохранена в базу данных.
          `.trim(),
        });

        return {
          success: true,
          message: "Заявка успешно отправлена",
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;

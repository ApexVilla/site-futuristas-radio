import React, { useEffect, useId, useRef, useState } from 'react';
import { Send, MessageSquarePlus, AlertCircle } from 'lucide-react';
import { CommentType } from '../types';
import { courses } from '../data';
import { Link } from './Router';
import { LEGAL_ROUTES, WHATSAPP_DISPLAY, buildWhatsAppUrl } from './legalInfo';

const TYPE_LABELS: Record<CommentType, string> = {
    duda: 'Duda / Pregunta',
    comentario: 'Comentario',
    sugerencia: 'Sugerencia',
};

export const OTHER_COURSE = 'otro';
const NAME_MAX = 80;
const MESSAGE_MAX = 1000;
const RESEND_LOCK_MS = 2500;

/** Modalidades tal como las publica data.ts («Presencial / Online» → Presencial, Online). */
function splitModalities(value?: string): string[] {
    return (value || '').split('/').map((m) => m.trim()).filter(Boolean);
}

const ALL_MODALITIES = Array.from(new Set(courses.flatMap((c) => splitModalities(c.modality))));

function modalitiesFor(courseId: string): string[] {
    const course = courses.find((c) => c.id === courseId);
    return course ? splitModalities(course.modality) : ALL_MODALITIES;
}

export interface OrientationRequest {
    name: string;
    courseId: string;
    modality: string;
    type: CommentType;
    message: string;
}

/** Texto que llega al WhatsApp oficial, legible para el equipo. */
export function buildOrientationMessage({ name, courseId, modality, type, message }: OrientationRequest): string {
    const course = courses.find((c) => c.id === courseId);
    const interest = course
        ? `Me interesa el curso de ${course.title}`
        : 'Aún no sé qué curso elegir y me gustaría recibir orientación';
    const lines = [`Hola, soy ${name.trim()}. ${interest}${modality ? ` (modalidad ${modality.toLowerCase()})` : ''}.`];
    if (message.trim()) lines.push(`${TYPE_LABELS[type]}: ${message.trim()}`);
    lines.push('', 'Enviado desde futuristasdelaradio.com');
    return lines.join('\n');
}

type Field = 'name' | 'course' | 'message';
type Errors = Partial<Record<Field, string>>;

const messageRequired = (type: CommentType) => type !== 'duda';

function validate(form: OrientationRequest): Errors {
    const errors: Errors = {};
    if (!form.name.trim()) errors.name = 'Escribe tu nombre.';
    if (!form.courseId) errors.course = 'Elige el curso que te interesa o «Otro / no estoy seguro».';
    if (messageRequired(form.type) && !form.message.trim()) {
        errors.message = form.type === 'sugerencia' ? 'Escribe tu sugerencia.' : 'Escribe tu comentario.';
    }
    return errors;
}

const inputBase =
    'w-full px-4 py-2 rounded-lg border text-gray-900 focus:ring-2 focus:ring-red-brand focus:border-transparent outline-none transition-all';
const borderFor = (invalid: boolean) => (invalid ? 'border-red-brand' : 'border-gray-200');

const FieldError: React.FC<{ id: string; message?: string }> = ({ id, message }) =>
    message ? (
        <p id={id} className="mt-1 text-sm text-red-700 flex items-center gap-1.5">
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{message}</span>
        </p>
    ) : null;

/**
 * Preguntas, sugerencias, comentarios y solicitudes de orientación.
 *
 * No envía ni guarda nada en el sitio: arma el mensaje y abre el WhatsApp
 * oficial para que la persona lo revise y lo envíe. Por eso no hay
 * <form action> (la CSP solo permite form-action 'self').
 */
const CommentForm: React.FC = () => {
    const ids = useId();
    const fieldId = (f: string) => `${ids}-${f}`;

    const [form, setForm] = useState<OrientationRequest>({
        name: '',
        courseId: '',
        modality: '',
        type: 'duda',
        message: '',
    });
    const [errors, setErrors] = useState<Errors>({});
    const [attempted, setAttempted] = useState(false);
    const [sending, setSending] = useState(false);
    const [openedUrl, setOpenedUrl] = useState<string | null>(null);
    const lockRef = useRef(false);
    const timerRef = useRef<number | undefined>(undefined);

    const refs = {
        name: useRef<HTMLInputElement>(null),
        course: useRef<HTMLSelectElement>(null),
        message: useRef<HTMLTextAreaElement>(null),
    };

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const update = (patch: Partial<OrientationRequest>) => {
        const next = { ...form, ...patch };
        // Si el curso nuevo no ofrece la modalidad elegida, se limpia.
        if (next.modality && !modalitiesFor(next.courseId).includes(next.modality)) next.modality = '';
        setForm(next);
        if (attempted) setErrors(validate(next));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (lockRef.current) return; // doble clic o doble Enter

        setAttempted(true);
        const found = validate(form);
        setErrors(found);
        const firstInvalid = (['name', 'course', 'message'] as Field[]).find((f) => found[f]);
        if (firstInvalid) {
            refs[firstInvalid].current?.focus();
            return;
        }

        lockRef.current = true;
        setSending(true);
        const url = buildWhatsAppUrl(buildOrientationMessage(form));
        window.open(url, '_blank', 'noopener,noreferrer');
        setOpenedUrl(url);
        timerRef.current = window.setTimeout(() => {
            lockRef.current = false;
            setSending(false);
        }, RESEND_LOCK_MS);
    };

    const describedBy = (field: Field, extra?: string) =>
        [errors[field] ? fieldId(`${field}-error`) : '', extra || ''].filter(Boolean).join(' ') || undefined;

    const modalityOptions = modalitiesFor(form.courseId);
    const isMessageRequired = messageRequired(form.type);

    const requiredMark = (
        <>
            <span className="text-vinotinto" aria-hidden="true"> *</span>
            <span className="sr-only"> (obligatorio)</span>
        </>
    );

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            aria-describedby={fieldId('nota')}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-8"
        >
            <div className="flex items-center gap-2 mb-6">
                <MessageSquarePlus className="text-vinotinto" size={24} aria-hidden="true" />
                <h3 className="text-xl font-bold text-gray-800 font-serif">Deja tu aporte</h3>
            </div>

            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <label htmlFor={fieldId('nombre')} className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre{requiredMark}
                        </label>
                        <input
                            ref={refs.name}
                            id={fieldId('nombre')}
                            type="text"
                            value={form.name}
                            onChange={(e) => update({ name: e.target.value })}
                            className={`${inputBase} ${borderFor(!!errors.name)}`}
                            placeholder="Tu nombre"
                            autoComplete="name"
                            maxLength={NAME_MAX}
                            required
                            aria-invalid={!!errors.name}
                            aria-describedby={describedBy('name')}
                        />
                        <FieldError id={fieldId('name-error')} message={errors.name} />
                    </div>

                    <div>
                        <label htmlFor={fieldId('tipo')} className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                        <select
                            id={fieldId('tipo')}
                            value={form.type}
                            onChange={(e) => update({ type: e.target.value as CommentType })}
                            className={`${inputBase} border-gray-200 appearance-none bg-white`}
                        >
                            <option value="duda">{TYPE_LABELS.duda}</option>
                            <option value="comentario">{TYPE_LABELS.comentario}</option>
                            <option value="sugerencia">{TYPE_LABELS.sugerencia}</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label htmlFor={fieldId('curso')} className="block text-sm font-medium text-gray-700 mb-1">
                            Curso de interés{requiredMark}
                        </label>
                        <select
                            ref={refs.course}
                            id={fieldId('curso')}
                            value={form.courseId}
                            onChange={(e) => update({ courseId: e.target.value })}
                            className={`${inputBase} ${borderFor(!!errors.course)} appearance-none bg-white`}
                            required
                            aria-invalid={!!errors.course}
                            aria-describedby={describedBy('course')}
                        >
                            <option value="">Elige un curso…</option>
                            {courses.map((course) => (
                                <option key={course.id} value={course.id}>{course.title}</option>
                            ))}
                            <option value={OTHER_COURSE}>Otro / no estoy seguro</option>
                        </select>
                        <FieldError id={fieldId('course-error')} message={errors.course} />
                    </div>

                    <div>
                        <label htmlFor={fieldId('modalidad')} className="block text-sm font-medium text-gray-700 mb-1">
                            Modalidad <span className="text-gray-500 font-normal">(opcional)</span>
                        </label>
                        <select
                            id={fieldId('modalidad')}
                            value={form.modality}
                            onChange={(e) => update({ modality: e.target.value })}
                            className={`${inputBase} border-gray-200 appearance-none bg-white`}
                        >
                            <option value="">Sin preferencia</option>
                            {modalityOptions.map((m) => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor={fieldId('mensaje')} className="block text-sm font-medium text-gray-700 mb-1">
                        Mensaje
                        {isMessageRequired ? requiredMark : <span className="text-gray-500 font-normal"> (opcional)</span>}
                    </label>
                    <textarea
                        ref={refs.message}
                        id={fieldId('mensaje')}
                        value={form.message}
                        onChange={(e) => update({ message: e.target.value })}
                        rows={3}
                        maxLength={MESSAGE_MAX}
                        className={`${inputBase} ${borderFor(!!errors.message)} resize-none`}
                        placeholder="Escribe tu duda, comentario o sugerencia aquí..."
                        required={isMessageRequired}
                        aria-invalid={!!errors.message}
                        aria-describedby={describedBy('message')}
                    />
                    <FieldError id={fieldId('message-error')} message={errors.message} />
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <p id={fieldId('nota')} className="text-xs text-gray-500 leading-relaxed md:max-w-md">
                        Al pulsar «Enviar por WhatsApp» se abrirá el WhatsApp oficial de Futuristas de la Radio ({WHATSAPP_DISPLAY}) con
                        tu mensaje ya escrito, para que lo revises y lo envíes tú. Este sitio no guarda ni publica lo que escribes.
                        Consulta nuestra{' '}
                        <Link to={LEGAL_ROUTES.privacy} className="text-vinotinto font-semibold underline underline-offset-2 hover:text-vinotinto-dark">
                            Política de Privacidad
                        </Link>
                        .
                    </p>
                    <button
                        type="submit"
                        disabled={sending}
                        className="px-6 py-2.5 bg-vinotinto text-white rounded-lg font-semibold hover:bg-vinotinto-dark transition-colors flex items-center justify-center gap-2 shrink-0 whitespace-nowrap disabled:opacity-70 disabled:cursor-wait"
                    >
                        <Send size={18} aria-hidden="true" />
                        {sending ? 'Abriendo WhatsApp…' : 'Enviar por WhatsApp'}
                    </button>
                </div>

                <div role="status" aria-live="polite">
                    {openedUrl && (
                        <p className="text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
                            Abrimos WhatsApp con tu mensaje en otra pestaña. Si no se abrió,{' '}
                            <a
                                href={openedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-vinotinto font-semibold underline underline-offset-2 hover:text-vinotinto-dark"
                            >
                                pulsa aquí para continuar en WhatsApp
                            </a>
                            .
                        </p>
                    )}
                </div>
            </div>
        </form>
    );
};

export default CommentForm;

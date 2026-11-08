import { useBlockProps } from '@wordpress/block-editor';

export default function save({ attributes }) {
    const { title, description, iconUrl, iconAlt } = attributes;

    return (
        <div data-id="card" {...useBlockProps.save({ className: 'p-6 rounded-xl bg-white shadow-md border border-zinc-200' })}>
            {iconUrl && (
                <figure className="size-10">
                    <img
                        src={iconUrl}
                        alt={iconAlt}
                        className="size-10"
                    />
                </figure>
            )}
            <h3 className="text-xl font-semibold text-zinc-900 mb-2">{title}</h3>
            <p className="text-zinc-600 text-sm leading-relaxed">{description}</p>
        </div>
    );
}
